window.ticLogin = location.protocol === 'https:' ? {
  id: '945291955201-16up455nkg6tp8qcg7qgtnifrmctggpd.apps.googleusercontent.com',
  error: '',
  acak: () => Array.from(crypto.getRandomValues(new Uint8Array(16)), b => b.toString(16).padStart(2, '0')).join(''),
  mulai() {
    const state = this.acak(), nonce = this.acak();
    localStorage.setItem('tic-login', state + '.' + nonce);
    location.href = 'https://accounts.google.com/o/oauth2/v2/auth?' + new URLSearchParams({
      client_id: this.id, response_type: 'id_token', scope: 'openid email profile', prompt: 'select_account',
      redirect_uri: location.origin + location.pathname.replace('index.html', ''), state, nonce
    });
    return new Promise(() => {});
  },
  async selesai(U, auth) {
    const h = new URLSearchParams(location.hash.slice(1)), token = h.get('id_token');
    if (token === null) {
      if (h.has('error')) { this.error = 'Login dibatalkan. Coba lagi.'; history.replaceState(null, '', location.pathname); }
      return;
    }
    history.replaceState(null, '', location.pathname);
    try {
      const simpan = localStorage.getItem('tic-login');
      localStorage.removeItem('tic-login');
      const isi = JSON.parse(atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')));
      if (simpan === h.get('state') + '.' + isi.nonce) await U.signInWithCredential(auth, U.GoogleAuthProvider.credential(token));
      else this.error = 'Login belum selesai. Coba lagi.';
    } catch (e) { this.error = 'Login gagal (' + (e.code || e.message) + '). Coba lagi.'; }
  }
} : null;
addEventListener('pageshow', e => { if (e.persisted) location.reload(); });
