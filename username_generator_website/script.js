function randomNumber(){ return Math.floor(Math.random()*900+100); }

function generateUsername(){
  const first = document.getElementById('first').value.trim().toLowerCase();
  const last = document.getElementById('last').value.trim().toLowerCase();
  const dob = document.getElementById('dob').value.trim();
  const pet = document.getElementById('pet').value.trim().toLowerCase();
  const number = document.getElementById('number').value.trim();

  const usernames = new Set();

  while(usernames.size < 10){
    const parts = [];
    if(first) parts.push(first);
    if(last) parts.push(last);
    if(pet) parts.push(pet.slice(0,3));
    if(number) parts.push(number);
    if(dob) parts.push(dob.replace(/-/g,''));

    if(parts.length===0) parts.push('user');

    let username = parts.join('_') + '_' + randomNumber();
    usernames.add(username);
  }

  const usernamesArray = Array.from(usernames);
  document.getElementById('result').textContent = usernamesArray[0];

  const historyDiv = document.getElementById('history');
  historyDiv.innerHTML = '';
  usernamesArray.forEach(name=>{
    const item = document.createElement('div');
    item.className = 'h-item';
    item.textContent = name;
    historyDiv.appendChild(item);
  });
}

document.getElementById('copyBtn').onclick = function(){
  const text = document.getElementById('result').textContent;
  if(!text) return;
  navigator.clipboard.writeText(text);
  alert('Copied: '+text);
};
