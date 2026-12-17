muatData('faq').then(list => {
  document.getElementById('faq-list').innerHTML = list.map(f =>
    `<details class="faq-item"><summary>${f.tanya}</summary><p>${f.jawab}</p></details>`).join('');
}).catch(console.error);
