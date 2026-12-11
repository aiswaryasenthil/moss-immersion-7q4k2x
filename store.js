/* ==========================================================================
   store.js  -  keeps the films ON THE HEADSET ITSELF.

   Films are copied once (from the staff setup page) into the browser's private
   storage on this headset. They are never uploaded anywhere and never become
   part of the website. You do not need to edit this file.
   ========================================================================== */
(function () {
  const DIR = "films";
  const supported = !!(navigator.storage && navigator.storage.getDirectory);

  async function dir() {
    const root = await navigator.storage.getDirectory();
    return root.getDirectoryHandle(DIR, { create: true });
  }
  async function exists(d, name) {
    try { await d.getFileHandle(name); return true; } catch (e) { return false; }
  }

  window.FilmStore = {
    supported: supported,

    // true only when a file was copied in completely
    async has(name) {
      if (!supported || !name) return false;
      try {
        const d = await dir();
        return (await exists(d, name + ".done")) && (await exists(d, name));
      } catch (e) { return false; }
    },

    async getFile(name) {
      if (!(await this.has(name))) return null;
      const d = await dir();
      return (await d.getFileHandle(name)).getFile();
    },

    // a temporary web address the video player can use; call revokeUrl when finished
    async getUrl(name) {
      const f = await this.getFile(name);
      return f ? URL.createObjectURL(f) : null;
    },
    revokeUrl(url) { try { if (url && url.indexOf("blob:") === 0) URL.revokeObjectURL(url); } catch (e) {} },

    async save(name, blob, onProgress) {
      const d = await dir();
      try { await d.removeEntry(name + ".done"); } catch (e) {}
      const fh = await d.getFileHandle(name, { create: true });
      const w = await fh.createWritable();
      const total = blob.size;
      let written = 0;
      try {
        const reader = blob.stream().getReader();
        for (;;) {
          const r = await reader.read();
          if (r.done) break;
          await w.write(r.value);
          written += r.value.length;
          if (onProgress) onProgress(written, total);
        }
        await w.close();
      } catch (err) {
        try { await w.abort(); } catch (e) {}
        try { await d.removeEntry(name); } catch (e) {}
        throw err;
      }
      const m = await d.getFileHandle(name + ".done", { create: true });
      const mw = await m.createWritable();
      await mw.write(String(total));
      await mw.close();
    },

    async remove(name) {
      const d = await dir();
      try { await d.removeEntry(name + ".done"); } catch (e) {}
      try { await d.removeEntry(name); } catch (e) {}
    },

    async estimate() { try { return await navigator.storage.estimate(); } catch (e) { return null; } },
    async persisted() { try { return await navigator.storage.persisted(); } catch (e) { return false; } },
    async persist() { try { return await navigator.storage.persist(); } catch (e) { return false; } }
  };
})();
