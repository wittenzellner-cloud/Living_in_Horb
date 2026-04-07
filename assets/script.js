
function handleDemoSubmit(event) {
  event.preventDefault();
  const result = document.getElementById('demoResult');
  if (result) {
    result.textContent = 'Demo erfolgreich: Die Anfrage wurde lokal simuliert. Für echte Buchungen brauchen Sie als Nächstes ein Formular-Backend, z. B. Next.js, Supabase oder Formspree.';
  }
  return false;
}
