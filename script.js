const filterButtons=document.querySelectorAll('.filters button');
const projects=document.querySelectorAll('.project[data-category]');
filterButtons.forEach(button=>button.addEventListener('click',()=>{filterButtons.forEach(item=>item.setAttribute('aria-pressed',String(item===button)));const filter=button.dataset.filter;projects.forEach(project=>{project.hidden=filter!=='all'&&project.dataset.category!==filter;});}));
const copyButton=document.getElementById('copy');
copyButton.addEventListener('click',async()=>{const email='mypatikarthik223@gmail.com';try{await navigator.clipboard.writeText(email);copyButton.textContent='Copied ✓';}catch(error){window.location.href='mailto:'+email;copyButton.textContent='Opening email';}setTimeout(()=>copyButton.textContent='Copy email',2200);});
const menuButton=document.getElementById('menu');const navLinks=document.getElementById('navlinks');
menuButton.addEventListener('click',()=>{const open=navLinks.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));menuButton.textContent=open?'×':'☰';});
navLinks.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{navLinks.classList.remove('open');menuButton.setAttribute('aria-expanded','false');menuButton.textContent='☰';}));
