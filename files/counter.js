fetch('https://api.resume-challange-yannik-hofer.com/visitors', {
  method: 'POST'
})
  .then(res => {
    if (!res.ok) {
      throw new Error(`API error: ${res.status} ${res.statusText}`);
    }
    return res.json();
  })
  .then(data => {
    document.getElementById('ViewerCount').innerText = data.ViewerCount;
  })
  .catch(error => console.log(error));
