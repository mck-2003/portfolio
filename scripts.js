$(document).ready(function() {
  $(".modalButton").click(function() {
    var id = $(this).attr('id');
    
    if (id === 'aratButton') {
      $('#aratModal').removeClass('hidden').addClass('show').fadeIn();
      content.addClass("obscured");
    }

  });

  $(".closeButton").click(function() {
    var id = $(this).attr('id');
    
    if (id === 'aratCloseButton') {
      $('#aratModal').removeClass('show').addClass('hidden').fadeOut();
      content.removeClass("obscured");
    }
  });
});