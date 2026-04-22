const axios = require('axios');

const customer = {
    firstname: 'Jane',
    lastname: 'Doe',
    email: 'jane@gmail.com'
};

axios
// .post('http://localhost:3000/customers', customer)
// .put('http://localhost:3000/customers/1', customer)
.delete('http://localhost:3000/customers/7')
.then(response => console.log(response))
.catch((err) => console.log(err));