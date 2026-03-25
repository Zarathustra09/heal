<template>
  <footer class="layout-footer">
    <div class="layout-footer-inner">
      <p>Built by Joshua Pardo - Full Stack Developer</p>
      <a href="https://github.com/Zarathustra09" target="_blank" rel="noreferrer">github.com/Zarathustra09</a>
    </div>
  </footer>
</template>

<style scoped>
.layout-footer {
  border-top: 1px solid #1e293b;
  background: #080c14;
  padding: 1.5rem 1rem;
}

.layout-footer-inner {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  gap: 1rem;
  flex-wrap: wrap;
  color: #64748b;
  font-family: 'DM Mono', monospace;
  font-size: 0.72rem;
}

.layout-footer-inner a {
  color: #3b82f6;
  text-decoration: none;
}
</style>

