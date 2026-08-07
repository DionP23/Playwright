const loginData = [

    {
        name: 'Username kosong',
        username: '',
        password: process.env.LOGIN_PASSWORD
    },

    {
        name: 'Password kosong',
        username: process.env.LOGIN_USERNAME,
        password: ''
    },

    {
        name: 'Password salah',
        username: process.env.LOGIN_USERNAME,
        password: 'wrong_password'
    },
    {
        name : 'Username Password Kosong',
        username : '',
        password : ''
    },
    {
        name : 'locked out user',
        username : 'locked_out_user',
        password : process.env.LOGIN_PASSWORD
    }


];

module.exports = loginData;