<script>
  function scrollLeft() {
    const carousel = document.getElementById('carousel');
    carousel.scrollBy({ left: -300, behavior: 'smooth' });
  }

  function scrollRight() {
    const carousel = document.getElementById('carousel');
    carousel.scrollBy({ left: 300, behavior: 'smooth' });
  }
</script>
