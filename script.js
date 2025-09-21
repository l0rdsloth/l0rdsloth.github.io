  document.addEventListener('DOMContentLoaded', function() {
      var myModal = new bootstrap.Modal(document.getElementById('ModalLabel'));
      myModal.show();
  });

  const QuotesAPI = {
    getQuotes: function () {
    fetch("products.json")
        .then((response) => {
            if (!response.ok) {
                throw new Error (`HTTP error, status = ${response.status}`);
            }
            return response.json();
        })

        .then((data) => {
          const products = data.schoolOfLife;
          const randint = Math.floor(Math.random() * products.length);
          const randProduct = products[randint];
          document.querySelector("#data").innerHTML = randProduct.Question;
        })
        .catch((error) => {
          document.querySelector("#data").innerHTML = "Failed";
        });
        }}


    window.onload = function () {
      QuotesAPI.getQuotes()
    }