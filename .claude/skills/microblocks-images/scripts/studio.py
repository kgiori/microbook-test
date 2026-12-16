#!/usr/bin/env python3
"""Serve the MicroBlocks pilot web editor locally, set up to make script pictures.

Usage: studio.py <output-dir>    then open http://127.0.0.1:8768/run-pilot/microblocks.html

Editor files are fetched live from microblocks.fun/run-pilot/. A helper is added
to the page. Call these from the page (they are all async):

    await mb.make('name', text)  load script text, have MicroBlocks draw it, and
                                 save the picture as <output-dir>/name.png. Refuses
                                 if a block would show its optional inputs, unless
                                 called as mb.make('name', text, {showOptional: true})
    await mb.open('name')        clear the editor, drop <output-dir>/name.png onto
                                 it as a reader would, and report what came back
    await mb.libraries()         library files that ship with MicroBlocks
    await mb.blocks('name')      the block definitions in one library
"""
import http.server, pathlib, re, sys, urllib.error, urllib.request

PORT = 8768
UPSTREAM = 'https://microblocks.fun'
APP = '/run-pilot/'
out = pathlib.Path(sys.argv[1]).resolve()
out.mkdir(parents=True, exist_ok=True)

HELPER = rb"""<script>
(() => {
  const sleep = (ms) => new Promise(r => setTimeout(r, ms));
  async function ready() {
    for (let i = 0; i < 60; i++) {
      try { if (MB_editor.project && MB_editor.scriptsPane() && MB_Files.fileNames.length) return; } catch (e) {}
      await sleep(500);
    }
    throw new Error('MicroBlocks did not finish loading in 30 seconds. Reload the page.');
  }
  async function clear() {
    await ready();
    await MB_editor.clearProject();
    await sleep(300);
  }
  function topBlocks() {
    return MB_editor.scriptsPane().children.filter(m => m instanceof BlockMorph);
  }
  // Blocks drawn with optional inputs showing. Blocks that repeat a section
  // (if / else if) have no fixed maximum and are not counted.
  function expandedBlocks(morph, found = []) {
    if ((morph instanceof BlockMorph) && morph.blockSpec && morph.blockSpec.includes(':') &&
        (morph.maxInputCount() !== Infinity) && (morph.inputs().length > morph.minInputCount())) {
      found.push(morph.selector + '   (' + morph.blockSpec + ')');
    }
    morph.children.forEach(c => expandedBlocks(c, found));
    return found;
  }
  function report() {
    return {
      libraries: [...MB_editor.project.libraries.values()].map(l => l.moduleName),
      scripts: MB_editor.allScriptsString()
    };
  }
  window.mb = {
    make: async (name, text, {showOptional = false} = {}) => {
      if (!/^[a-z0-9][a-z0-9-]*$/.test(name)) throw new Error('name must be lowercase-with-hyphens');
      await clear();
      await MB_editor.pasteScriptText('GP Script\n' + text);
      await sleep(500);
      const tops = topBlocks();
      if (tops.length !== 1) throw new Error('expected one script, got ' + tops.length + '. Make one picture per script.');
      const expanded = showOptional ? [] : expandedBlocks(tops[0]);
      if (expanded.length) throw new Error('Not saved: these blocks would show their optional inputs (the ones after the ":").\n  ' +
        expanded.join('\n  ') + '\nLeave those values out of the script text. If the author asked to see them, ' +
        'or the script needs a value other than the default, pass {showOptional: true}.');
      let saving = null;
      MB_editor.saveDataAsFile = (data) => {
        saving = fetch('/save/' + name + '.png', {method: 'POST', body: data});
      };
      MB_editor.exportScriptImage(tops[0]);
      if (!saving) throw new Error('MicroBlocks did not produce a picture');
      const r = await saving;
      if (!r.ok) throw new Error('could not save the picture: ' + r.status);
      return {saved: name + '.png', ...report()};
    },
    open: async (name) => {
      await clear();
      const r = await fetch('/saved/' + name + '.png');
      if (!r.ok) throw new Error('no saved picture called ' + name);
      await MB_editor.processDroppedFile(name + '.png', new Uint8Array(await r.arrayBuffer()));
      await sleep(500);
      return report();
    },
    libraries: async () => {
      await ready();
      return MB_Files.allFilesIn('Libraries').filter(p => p.endsWith('.ubl'));
    },
    blocks: async (name) => {
      await ready();
      const path = MB_editor.findLibraryFile(name);
      if (!path) throw new Error('MicroBlocks has no library file called ' + name);
      const text = await MB_Files.readFile(path);
      return text.split('\n').filter(l => /^\s*spec /.test(l)).join('\n');
    }
  };
})();
</script>"""


class Handler(http.server.BaseHTTPRequestHandler):
    def log_message(self, *args):
        pass

    def _reply(self, code, body=b'', ctype='text/plain'):
        self.send_response(code)
        self.send_header('Content-Type', ctype)
        self.send_header('Content-Length', str(len(body)))
        self.send_header('Cache-Control', 'no-store')
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        m = re.fullmatch(r'/saved/([a-z0-9][a-z0-9-]*\.png)', self.path)
        if m:
            f = out / m.group(1)
            return self._reply(200, f.read_bytes(), 'image/png') if f.is_file() else self._reply(404)
        if not self.path.startswith(APP) or '..' in self.path:
            return self._reply(404)
        req = urllib.request.Request(UPSTREAM + self.path, headers={'User-Agent': 'microblocks-image-studio'})
        try:
            with urllib.request.urlopen(req, timeout=30) as r:
                body, ctype = r.read(), r.headers.get('Content-Type', 'application/octet-stream')
        except urllib.error.HTTPError as e:
            return self._reply(e.code)
        except urllib.error.URLError as e:
            return self._reply(502, str(e).encode())
        if self.path.split('?')[0] == APP + 'microblocks.html':
            # The editor forces https for USB access; pictures need no board, so stay on http.
            body = body.replace(b"location.protocol = 'https:';", b'')
            body = body.replace(b'</body>', HELPER + b'</body>') if b'</body>' in body else body + HELPER
        self._reply(200, body, ctype)

    def do_POST(self):
        m = re.fullmatch(r'/save/([a-z0-9][a-z0-9-]*\.png)', self.path)
        data = self.rfile.read(int(self.headers['Content-Length']))
        if not m or not data.startswith(b'\x89PNG'):
            return self._reply(400)
        (out / m.group(1)).write_bytes(data)
        self._reply(204)


print(f'MicroBlocks image studio: http://127.0.0.1:{PORT}{APP}microblocks.html  ->  {out}', flush=True)
http.server.ThreadingHTTPServer(('127.0.0.1', PORT), Handler).serve_forever()
