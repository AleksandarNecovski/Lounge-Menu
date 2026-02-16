// // 1️⃣ Smooth scroll за navbar линкови
// document.querySelectorAll('nav a').forEach(link => {
//     link.addEventListener('click', function(e) {
//         e.preventDefault();
//         const target = document.querySelector(this.getAttribute('href'));
//         if(target){
//             target.scrollIntoView({ behavior: 'smooth' });
//         }
//     });
// });
//
// // 2️⃣ Fade-in / reveal animation при скрол
// const items = document.querySelectorAll('.category, .item');
//
// window.addEventListener('scroll', () => {
//     const triggerBottom = window.innerHeight / 5 * 4;
//
//     items.forEach(item => {
//         const itemTop = item.getBoundingClientRect().top;
//         if(itemTop < triggerBottom){
//             item.classList.add('show');
//         }
//     });
// });
//
// // 3️⃣ Click-to-zoom modal за слики
// const images = document.querySelectorAll('.item img');
//
// images.forEach(img => {
//     img.addEventListener('click', () => {
//         const modal = document.createElement('div');
//         modal.classList.add('modal');
//         modal.innerHTML = `
//             <div class="modal-content">
//                 <span class="close">&times;</span>
//                 <img src="${img.src}" alt="${img.alt}">
//             </div>`;
//         document.body.appendChild(modal);
//
//         // Затвори modal при клик на x
//         modal.querySelector('.close').addEventListener('click', () => {
//             modal.remove();
//         });
//
//         // Затвори modal при клик надвор од сликата
//         modal.addEventListener('click', e => {
//             if(e.target === modal){
//                 modal.remove();
//             }
//         });
//     });
// });
//
// // 4️⃣ Hover highlight при кликање (interactive feedback)
// items.forEach(item => {
//     item.addEventListener('mouseenter', () => {
//         item.style.transform = "translateY(-10px) scale(1.05)";
//     });
//     item.addEventListener('mouseleave', () => {
//         item.style.transform = "translateY(0) scale(1)";
//     });
// });
