const form = document.getElementById('subscribeForm');
const message = document.getElementById('message');

form.addEventListener('submit', function(e){
  e.preventDefault();

  emailjs.sendForm('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', this)
    .then(() => {
      message.style.color = "lime";
      message.innerText = "Thank you! You are subscribed. New cafe info will reach you soon.";
      form.reset();
    }, (err) => {
      message.style.color = "red";
      message.innerText = "Oops! Something went wrong. Try again.";
      console.log(err);
    });
});
