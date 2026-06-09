document.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize Lucide Icons
  lucide.createIcons();

  // 2. Mobile Menu Toggle
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const menuIcon = document.getElementById('menu-icon');
  const closeIcon = document.getElementById('close-icon');

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
      const isHidden = mobileMenu.classList.contains('hidden');
      if (isHidden) {
        mobileMenu.classList.remove('hidden');
        menuIcon.classList.add('hidden');
        closeIcon.classList.remove('hidden');
      } else {
        mobileMenu.classList.add('hidden');
        menuIcon.classList.remove('hidden');
        closeIcon.classList.add('hidden');
      }
    });

    // Close menu when clicking a link
    const mobileLinks = mobileMenu.querySelectorAll('a');
    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        menuIcon.classList.remove('hidden');
        closeIcon.classList.add('hidden');
      });
    });
  }

  // 3. Experience Tabs
  const tabProject = document.getElementById('tab-project');
  const tabData = document.getElementById('tab-data');
  const contentProject = document.getElementById('content-project');
  const contentData = document.getElementById('content-data');

  const activeClasses = ['bg-white', 'text-[#0B1120]', 'font-semibold', 'shadow-sm'];
  const inactiveClasses = ['text-[#64708A]', 'hover:text-[#0B1120]'];

  if (tabProject && tabData) {
    tabProject.addEventListener('click', () => {
      // Show project content
      contentProject.classList.remove('hidden');
      contentData.classList.add('hidden');
      
      // Update tab styles
      tabProject.classList.add(...activeClasses);
      tabProject.classList.remove(...inactiveClasses);
      
      tabData.classList.remove(...activeClasses);
      tabData.classList.add(...inactiveClasses);
    });

    tabData.addEventListener('click', () => {
      // Show data content
      contentData.classList.remove('hidden');
      contentProject.classList.add('hidden');
      
      // Update tab styles
      tabData.classList.add(...activeClasses);
      tabData.classList.remove(...inactiveClasses);
      
      tabProject.classList.remove(...activeClasses);
      tabProject.classList.add(...inactiveClasses);
    });
  }

  // 4. Skills Filtering and Search
  const filterBtns = document.querySelectorAll('.filter-btn');
  const searchInput = document.getElementById('skill-search');
  const skillCards = document.querySelectorAll('.skill-card');
  const noSkillsMsg = document.getElementById('no-skills-msg');

  let activeFilter = 'All Skills';
  let searchTerm = '';

  function updateSkills() {
    let visibleCount = 0;

    skillCards.forEach(card => {
      const name = card.getAttribute('data-name').toLowerCase();
      const category = card.getAttribute('data-category');

      const matchesCategory = activeFilter === 'All Skills' || category === activeFilter;
      const matchesSearch = name.includes(searchTerm);

      if (matchesCategory && matchesSearch) {
        card.style.display = 'flex';
        visibleCount++;
      } else {
        card.style.display = 'none';
      }
    });

    if (visibleCount === 0) {
      noSkillsMsg.classList.remove('hidden');
    } else {
      noSkillsMsg.classList.add('hidden');
    }
  }

  if (filterBtns.length > 0) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        // Update active class
        filterBtns.forEach(b => {
          b.classList.remove('bg-[#0B1120]', 'text-white', 'font-medium');
          b.classList.add('bg-white', 'border', 'border-[#E2E5EB]', 'text-[#64708A]', 'hover:border-[#C9A84C]');
        });
        
        const target = e.target;
        target.classList.remove('bg-white', 'border', 'border-[#E2E5EB]', 'text-[#64708A]', 'hover:border-[#C9A84C]');
        target.classList.add('bg-[#0B1120]', 'text-white', 'font-medium');

        activeFilter = target.getAttribute('data-filter');
        updateSkills();
      });
    });
  }

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchTerm = e.target.value.toLowerCase();
      updateSkills();
    });
  }

  // 5. Contact Copy Buttons
  const copyEmailBtn = document.getElementById('copy-email-btn');
  const copyPhoneBtn = document.getElementById('copy-phone-btn');

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', () => {
      navigator.clipboard.writeText('pkvidana@gmail.com');
      copyEmailBtn.textContent = 'Copied!';
      setTimeout(() => {
        copyEmailBtn.textContent = 'Copy';
      }, 2000);
    });
  }

  if (copyPhoneBtn) {
    copyPhoneBtn.addEventListener('click', () => {
      navigator.clipboard.writeText('+94 70 142 0369');
      copyPhoneBtn.textContent = 'Copied!';
      setTimeout(() => {
        copyPhoneBtn.textContent = 'Copy';
      }, 2000);
    });
  }
});
