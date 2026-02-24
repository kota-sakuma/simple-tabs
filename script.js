document.addEventListener('DOMContentLoaded', function () {
  const tabButtons = document.querySelectorAll('.tab');
  const tabContents = document.querySelectorAll('.tab-content');

  tabButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      const targetId = this.getAttribute('data-tab');

      // Remove active class from all tab buttons and tab contents
      tabButtons.forEach(function (btn) {
        btn.classList.remove('active');
      });
      tabContents.forEach(function (content) {
        content.classList.remove('active');
      });

      // Add active class to the target tab button and tab content
      this.classList.add('active');
      const targetContent = document.querySelector('.tab-content[data-content="' + targetId + '"]');
      if (targetContent) {
        targetContent.classList.add('active');
      }
    });
  });
});
