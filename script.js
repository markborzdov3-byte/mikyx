```javascript
function openPage(pageId, element, isDropdown = false) {
    const sections = document.querySelectorAll('.page-section');
    sections.forEach(sec => sec.classList.remove('active'));

    document.getElementById(pageId).classList.add('active');

    document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.remove('active'));
    document.querySelectorAll('.dropdown-item').forEach(item => item.classList.remove('active'));

    if (isDropdown) {
        document.getElementById('misc-main-btn').classList.add('active');
        element.classList.add('active');
    } else if (element) {
        element.classList.add('active');
    }

    window.scrollTo({ top: 0, behavior: 'smooth' }); {
    
    }