<script setup>
const api = useRuntimeConfig().public.apiUrl;

const fallback = {
  profile: { name: 'Ari Candra Arkananta', title: 'Software Engineer & Technical Leader', tagline: 'Membangun produk web yang cepat, rapi, dan scalable.', email: 'halo@example.com', about: 'Tulis ringkasan tentang diri Anda di sini.' },
  experiences: [{ id: 1, role: 'Technical Leader', company: 'Perusahaan A', period: '2022 – Sekarang', summary: 'Memimpin tim engineering.' }],
  projects: [{ id: 1, title: 'Proyek Satu', description: 'Deskripsi singkat.', url: '#', tags: ['Laravel', 'MySQL'] }],
  skills: [{ id: 1, name: 'Laravel', group: 'Backend' }, { id: 2, name: 'Nuxt', group: 'Frontend' }],
  posts: [{ id: 1, title: 'Artikel Pertama', excerpt: 'Ringkasan.', published_at: '2026-01-01' }],
};

const { data } = await useFetch(`${api}/api/portfolio`, { default: () => fallback });
const d = computed(() => {
  const val = data.value || fallback;
  return {
    ...fallback,
    ...val,
    profile: { ...fallback.profile, ...(val.profile || {}) },
    experiences: Array.isArray(val.experiences) ? val.experiences : fallback.experiences,
    projects: Array.isArray(val.projects) ? val.projects : fallback.projects,
    skills: Array.isArray(val.skills) ? val.skills : fallback.skills,
    posts: Array.isArray(val.posts) ? val.posts : fallback.posts,
  };
});
const groups = computed(() => [...new Set(d.value.skills.map((s) => s.group))]);

const form = reactive({ name: '', email: '', message: '', website: '' });
const state = ref('idle');
async function send() {
  state.value = 'sending';
  try {
    await $fetch(`${api}/api/contact`, { method: 'POST', body: form });
    Object.assign(form, { name: '', email: '', message: '', website: '' });
    state.value = 'ok';
  } catch { state.value = 'error'; }
}
</script>

<template>
  <header class="nav">
    <div class="nav-inner">
      <div class="logo"><i>A</i>Ar Dev<b>.</b></div>
      <nav class="links">
        <a href="#about">About</a><a href="#skills">Expertise</a><a href="#experience">Experiences</a>
        <a href="#projects">Projects</a><a href="#contact">Contact</a>
      </nav>
      <div class="right">
        <div class="lang"><span>ID</span><span class="on">EN</span></div>
        <a class="hire" href="#contact">Hire me →</a>
      </div>
    </div>
  </header>
  <main>
    <section class="hero">
      <div>
        <span class="badge">Available for new projects</span>
        <h1>{{ d.profile.title }}<em>.</em></h1>
        <p class="lead">{{ d.profile.tagline }}</p>
        <div class="cta"><a class="btn" href="#projects">Lihat proyek</a><a class="btn ghost" href="#contact">Hubungi saya</a></div>
      </div>
      <div class="photo">
        <div class="img">Foto Anda</div>
        <div class="float a">Laravel</div><div class="float b">Vue</div>
      </div>
    </section>

    <section id="about">
      <span id="skills" class="eyebrow">About</span>
      <h2>Tentang</h2>
      <p>{{ d.profile.about }}</p>
      <div v-for="g in groups" :key="g" class="chips">
        <span class="label">{{ g }}</span>
        <span v-for="s in d.skills.filter((x) => x.group === g)" :key="s.id" class="chip">{{ s.name }}</span>
      </div>
    </section>

    <section id="experience">
      <h2>Pengalaman</h2>
      <ol class="timeline">
        <li v-for="x in d.experiences" :key="x.id">
          <span class="period">{{ x.period }}</span>
          <h3>{{ x.role }} · {{ x.company }}</h3>
          <p>{{ x.summary }}</p>
        </li>
      </ol>
    </section>

    <section id="projects">
      <h2>Proyek</h2>
      <div class="grid">
        <a v-for="p in d.projects" :key="p.id" :href="p.url || '#'" class="card">
          <h3>{{ p.title }}</h3><p>{{ p.description }}</p>
          <div class="chips"><span v-for="t in p.tags || []" :key="t" class="chip">{{ t }}</span></div>
        </a>
      </div>
    </section>

    <section id="blog">
      <h2>Tulisan</h2>
      <article v-for="p in d.posts" :key="p.id" class="post">
        <time>{{ String(p.published_at).slice(0, 10) }}</time><h3>{{ p.title }}</h3><p>{{ p.excerpt }}</p>
      </article>
    </section>

    <section id="contact">
      <h2>Kontak</h2>
      <p>Atau email: <a :href="`mailto:${d.profile.email}`">{{ d.profile.email }}</a></p>
      <form class="form" @submit.prevent="send">
        <input v-model="form.name" placeholder="Nama" required />
        <input v-model="form.email" type="email" placeholder="Email" required />
        <textarea v-model="form.message" placeholder="Pesan" rows="5" required />
        <button :disabled="state === 'sending'">{{ state === 'sending' ? 'Mengirim…' : 'Kirim pesan' }}</button>
        <p v-if="state === 'ok'" class="ok">Terkirim, terima kasih!</p>
        <p v-if="state === 'error'" class="err">Gagal mengirim.</p>
      </form>
    </section>
  </main>
  <footer>© {{ new Date().getFullYear() }} {{ d.profile.name }}. Dibangun dengan Laravel + Nuxt.</footer>
</template>
