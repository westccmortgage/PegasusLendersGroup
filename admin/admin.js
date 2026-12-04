/* Central admin preview. Uses the existing PCN sign-in only to demonstrate the gate.
   No product tables, leads, deals, or operational records are queried here.
   This static preview is not production access control: real data must be served
   only through server/edge routes with authorization checked on every request. */
(() => {
  const SUPABASE_URL = "https://auth.pegasuscapitalnetwork.com";
  const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_hrR8wI6hM921mnxk7bBE_A_YKxWsoBI";
  const client = window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
    auth: { persistSession: true, autoRefreshToken: true, storageKey: "plg.admin.preview.auth" }
  });

  const loginView = document.getElementById("login-view");
  const workspace = document.getElementById("workspace-view");
  const form = document.getElementById("login-form");
  const errorBox = document.getElementById("login-error");
  const submit = document.getElementById("sign-in");

  function setError(message) { errorBox.textContent = message || ""; }
  function showLogin(message) {
    workspace.hidden = true;
    loginView.hidden = false;
    setError(message || "");
  }
  function showWorkspace(user) {
    loginView.hidden = true;
    workspace.hidden = false;
    document.getElementById("user-email").textContent = user.email || "Authorized user";
  }

  async function confirmAdmin(session) {
    if (!session || !session.user) return false;
    const { data, error } = await client
      .from("profiles")
      .select("is_admin, role")
      .eq("id", session.user.id)
      .maybeSingle();
    if (error) throw error;
    return !!data && (data.is_admin === true || data.role === "admin");
  }

  async function enterIfAdmin(session) {
    try {
      const allowed = await confirmAdmin(session);
      if (!allowed) {
        await client.auth.signOut({ scope: "local" });
        showLogin("This account does not have Pegasus Capital Network administrator access.");
        return false;
      }
      showWorkspace(session.user);
      return true;
    } catch (_) {
      showLogin("We could not verify administrator access. Please try again.");
      return false;
    }
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    setError("");
    submit.disabled = true;
    submit.textContent = "Signing in…";
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    try {
      const { data, error } = await client.auth.signInWithPassword({ email, password });
      if (error) throw error;
      await enterIfAdmin(data.session);
    } catch (error) {
      setError(error && error.message === "Invalid login credentials"
        ? "Email or password is incorrect."
        : "Sign-in could not be completed. Please check the details and try again.");
    } finally {
      submit.disabled = false;
      submit.innerHTML = 'Sign in <span aria-hidden="true">→</span>';
    }
  });

  document.getElementById("sign-out").addEventListener("click", async () => {
    await client.auth.signOut({ scope: "local" });
    showLogin("You have signed out.");
  });

  const titles = {
    overview: "Overview", products: "Sites & products", access: "People & access",
    network: "Capital network", operations: "Project operations",
    content: "Content & opportunities", records: "Compliance & records",
    audit: "Audit log", settings: "Settings & integrations"
  };
  function openView(view) {
    const title = titles[view] || "Overview";
    document.getElementById("crumb-current").textContent = title;
    document.querySelectorAll(".nav-item").forEach((item) => {
      const active = item.dataset.view === view;
      item.classList.toggle("active", active);
      item.setAttribute("aria-current", active ? "page" : "false");
    });
    const content = document.getElementById("view-content");
    if (view === "overview") {
      content.innerHTML = document.getElementById("overview-template").innerHTML;
      return;
    }
    if (view === "products") {
      content.innerHTML = document.getElementById("products-template").innerHTML;
      return;
    }
    content.innerHTML = `
      <div class="welcome-row"><div><div class="eyebrow">GROUP ADMINISTRATION</div><h1>${title}</h1><p class="subhead">This section will be connected after its access rules are reviewed.</p></div></div>
      <div class="empty-panel"><div><span class="empty-status">Not connected</span><strong>No live data or actions in this preview</strong><p>This area is reserved for ${title.toLowerCase()}. The preview does not read or change product records.</p></div></div>
      <footer class="footer-note">Pegasus Lenders Group · Central Administration Preview</footer>`;
  }
  document.getElementById("side-nav").addEventListener("click", (event) => {
    const item = event.target.closest("[data-view]");
    if (item) openView(item.dataset.view);
  });
  document.getElementById("view-content").addEventListener("click", (event) => {
    const link = event.target.closest("[data-open]");
    if (link) openView(link.dataset.open);
  });

  const overview = document.createElement("template");
  overview.id = "overview-template";
  overview.innerHTML = document.getElementById("view-content").innerHTML;
  document.body.appendChild(overview);

  const products = document.createElement("template");
  products.id = "products-template";
  products.innerHTML = `
    <div class="welcome-row"><div><div class="eyebrow">CORPORATE ADMINISTRATION</div><h1>Sites &amp; products</h1><p class="subhead">Known Pegasus properties and their connection status to this console.</p></div></div>
    <div class="notice"><span class="notice-icon">i</span><div><strong>Preview only</strong><p>“Not connected” means the central console does not access that system. It does not describe the live status of the website.</p></div></div>
    <section class="section-block"><div class="product-grid">
      <article class="product-card"><div class="product-top"><span class="product-symbol">PCN</span><span class="status-pill"><i></i>Not connected</span></div><h3>Pegasus Capital Network</h3><p>Principal capital network</p><div class="product-foot"><span>pegasuscapitalnetwork.com</span></div></article>
      <article class="product-card"><div class="product-top"><span class="product-symbol">PLG</span><span class="status-pill"><i></i>Not connected</span></div><h3>Pegasus Lenders Group</h3><p>Corporate website</p><div class="product-foot"><span>pegasuslendersgroup.com</span></div></article>
      <article class="product-card"><div class="product-top"><span class="product-symbol">PD</span><span class="status-pill"><i></i>Not connected</span></div><h3>Pegasus Direct Lending</h3><p>Direct lending brand</p><div class="product-foot"><span>Domain routing to verify</span></div></article>
      <article class="product-card"><div class="product-top"><span class="product-symbol">PPN</span><span class="status-pill"><i></i>Not connected</span></div><h3>Pegasus Private Network</h3><p>Separate member product</p><div class="product-foot"><span>Administration to map</span></div></article>
    </div></section><footer class="footer-note">Pegasus Lenders Group · Central Administration Preview</footer>`;
  document.body.appendChild(products);

  document.addEventListener("DOMContentLoaded", async () => {
    const { data } = await client.auth.getSession();
    if (data.session) await enterIfAdmin(data.session);
    else showLogin();
  });
})();