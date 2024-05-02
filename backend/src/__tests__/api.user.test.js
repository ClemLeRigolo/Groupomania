const app = require('../app');
const request = require('supertest');

/* global test expect */

test('Test if user can log in and list users', async () => {
  let response = await request(app)
    .post('/login')
    .send({ email: 'Sebastien.Viardot@grenoble-inp.fr', password: '123456' });
  expect(response.statusCode).toBe(200);
  expect(response.body).toHaveProperty('token');
  response = await request(app)
    .get('/api/users')
    .set('x-access-token', response.body.token);
  expect(response.statusCode).toBe(200);
  expect(response.body.message).toBe('Returning users');
  expect(response.body.data.length).toBeGreaterThan(0);
});

test('Test if en user can create an account and log in', async () => {
  let response = await request(app)
    .post('/api/users')
    .send({ name: 'John Doe', email: 'john.doe@grenoble-inp.org', password: '1m02P@SsF0rt!' });
  expect(response.statusCode).toBe(200);
  expect(response.body.message).toBe('User Added');
  response = await request(app)
    .post('/login')
    .send({ email: 'john.doe@grenoble-inp.org', password: '1m02P@SsF0rt!' });
  expect(response.statusCode).toBe(200);
  expect(response.body).toHaveProperty('token');
});

test('Test if an user cant update his email', async () => {
  let response = await request(app)
    .post('/login')
    .send({ email: 'john.doe@grenoble-inp.org', password: '1m02P@SsF0rt!' });
  expect(response.statusCode).toBe(200);
  expect(response.body).toHaveProperty('token');
  response = await request(app)
    .put('/api/users/2')
    .set('x-access-token', response.body.token)
    .send({ email: 'john.new.doe@grenoble-inp.org' });
  expect(response.statusCode).toBe(403);
  expect(response.body.message).toBe('Accès refusé');
});

test('Test if an user can update his password', async () => {
  let response = await request(app)
    .post('/login')
    .send({ email: 'john.doe@grenoble-inp.org', password: '1m02P@SsF0rt!' });
  expect(response.statusCode).toBe(200);
  expect(response.body).toHaveProperty('token');
  response = await request(app)
    .put('/api/password')
    .set('x-access-token', response.body.token)
    .send({ password: '1m02P@SsF0rt!2' });
  expect(response.statusCode).toBe(200);
  expect(response.body.message).toBe('Mot de passe mis à jour avec succès');
});

test('Test if an admin can update an user', async () => {
  let response = await request(app)
    .post('/login')
    .send({ email: 'Sebastien.Viardot@grenoble-inp.fr', password: '123456' });
  expect(response.statusCode).toBe(200);
  expect(response.body).toHaveProperty('token');
  response = await request(app)
    .put('/api/users/2')
    .set('x-access-token', response.body.token)
    .send({ name: 'John Deux' });
  expect(response.statusCode).toBe(200);
  expect(response.body.message).toBe('User updated');
});

test('Test if an user can create an account with an already used email', async () => {
  const response = await request(app)
    .post('/api/users')
    .send({ name: 'John Trois', email: 'john.doe@grenoble-inp.org', password: '1m02P@SsF0rt!' });
  expect(response.statusCode).toBe(400);
  expect(response.body.message).toBe('Validation error');
});

test('Test if an user try something with a wrong token', async () => {
  let response = await request(app)
    .post('/login')
    .send({ email: 'john.doe@grenoble-inp.org', password: '1m02P@SsF0rt!2' });
  expect(response.statusCode).toBe(200);
  expect(response.body).toHaveProperty('token');
  response = await request(app)
    .get('/api/users')
    .set('x-access-token', response.body.token + 'a');
  expect(response.statusCode).toBe(403);
  expect(response.body.message).toBe('Token invalide');
});

test('Test if an user try something without token', async () => {
  const response = await request(app)
    .get('/api/users');
  expect(response.statusCode).toBe(403);
  expect(response.body.message).toBe('Token non fourni');
});

test('Test if an user can list his groups', async () => {
  let response = await request(app)
    .post('/login')
    .send({ email: 'john.doe@grenoble-inp.org', password: '1m02P@SsF0rt!2' });
  expect(response.statusCode).toBe(200);
  expect(response.body).toHaveProperty('token');
  response = await request(app)
    .get('/api/mygroups')
    .set('x-access-token', response.body.token);
  expect(response.statusCode).toBe(200);
  expect(response.body.message).toBe('Returning user groups');
});

test('Test if an user can create a group', async () => {
  let response = await request(app)
    .post('/login')
    .send({ email: 'john.doe@grenoble-inp.org', password: '1m02P@SsF0rt!2' });
  expect(response.statusCode).toBe(200);
  expect(response.body).toHaveProperty('token');
  response = await request(app)
    .post('/api/mygroups')
    .set('x-access-token', response.body.token)
    .send({ name: 'Groupe de John' });
  expect(response.statusCode).toBe(200);
  expect(response.body.message).toBe('Group Created');
});

test('Test get group owned by user and list the memebers', async () => {
  let response = await request(app)
    .post('/login')
    .send({ email: 'john.doe@grenoble-inp.org', password: '1m02P@SsF0rt!2' });
  expect(response.statusCode).toBe(200);
  expect(response.body).toHaveProperty('token');
  const token = response.body.token;
  response = await request(app)
    .get('/api/mygroups')
    .set('x-access-token', token);
  expect(response.statusCode).toBe(200);
  expect(response.body.message).toBe('Returning user groups');
  expect(response.body.data.length).toBeGreaterThan(0);
  const gid = response.body.data[0].id;
  response = await request(app)
    .get(`/api/mygroups/${gid}`)
    .set('x-access-token', token);
  expect(response.statusCode).toBe(200);
  expect(response.body.message).toBe('Returning group members');
});

test('Test if an user can add a member to his group', async () => {
  let response = await request(app)
    .post('/login')
    .send({ email: 'john.doe@grenoble-inp.org', password: '1m02P@SsF0rt!2' });
  expect(response.statusCode).toBe(200);
  expect(response.body).toHaveProperty('token');
  const token = response.body.token;
  response = await request(app)
    .get('/api/mygroups')
    .set('x-access-token', token);
  expect(response.statusCode).toBe(200);
  expect(response.body.message).toBe('Returning user groups');
  expect(response.body.data.length).toBeGreaterThan(0);
  const gid = response.body.data[0].id;
  response = await request(app)
    .get('/api/users')
    .set('x-access-token', token);
  expect(response.statusCode).toBe(200);
  expect(response.body.message).toBe('Returning users');
  expect(response.body.data.length).toBeGreaterThan(0);
  const uid = response.body.data[0].id;
  response = await request(app)
    .put(`/api/mygroups/${gid}/${uid}`)
    .set('x-access-token', token);
  expect(response.statusCode).toBe(200);
  expect(response.body.message).toBe('User added to group');
});

test('Test if an user can remove a member from his group', async () => {
  let response = await request(app)
    .post('/login')
    .send({ email: 'john.doe@grenoble-inp.org', password: '1m02P@SsF0rt!2' });
  expect(response.statusCode).toBe(200);
  expect(response.body).toHaveProperty('token');
  const token = response.body.token;
  response = await request(app)
    .get('/api/mygroups')
    .set('x-access-token', token);
  expect(response.statusCode).toBe(200);
  expect(response.body.message).toBe('Returning user groups');
  expect(response.body.data.length).toBeGreaterThan(0);
  const gid = response.body.data[0].id;
  response = await request(app)
    .get(`/api/mygroups/${gid}`)
    .set('x-access-token', token);
  expect(response.statusCode).toBe(200);
  expect(response.body.message).toBe('Returning group members');
  expect(response.body.data.length).toBeGreaterThan(0);
  const uid = response.body.data[0].id;
  response = await request(app)
    .delete(`/api/mygroups/${gid}/${uid}`)
    .set('x-access-token', token);
  expect(response.statusCode).toBe(200);
  expect(response.body.message).toBe('User ' + uid + ' removed from group ' + gid);
});

test('Test if an user can list groups where he is a member', async () => {
  let response = await request(app)
    .post('/login')
    .send({ email: 'john.doe@grenoble-inp.org', password: '1m02P@SsF0rt!2' });
  expect(response.statusCode).toBe(200);
  expect(response.body).toHaveProperty('token');
  response = await request(app)
    .get('/api/groupsmember')
    .set('x-access-token', response.body.token);
  expect(response.statusCode).toBe(200);
  expect(response.body.message).toBe('Returning groups current user is in');
});

test('Test if an admin can delete an user', async () => {
  let response = await request(app)
    .post('/login')
    .send({ email: 'Sebastien.Viardot@grenoble-inp.fr', password: '123456' });
  expect(response.statusCode).toBe(200);
  expect(response.body).toHaveProperty('token');
  response = await request(app)
    .delete('/api/users/2')
    .set('x-access-token', response.body.token);
  expect(response.statusCode).toBe(200);
  expect(response.body.message).toBe('User deleted');
});

test('Test if an user can log on an unexisting account', async () => {
  const response = await request(app)
    .post('/login')
    .send({ email: 'existe.pas@grenoble-inp.org', password: '1m02P@SsF0rt!' });
  expect(response.statusCode).toBe(403);
  expect(response.body.message).toBe('Wrong email/password');
});

test('Test if an user can create an account with a weak password', async () => {
  const response = await request(app)
    .post('/api/users')
    .send({ name: 'John Doe', email: 'john.doe@grenoble-inp.org', password: '123456' });
  expect(response.statusCode).toBe(400);
  expect(response.body.message).toBe('Weak password!');
});

test('Test if an user can create an account with an invalid email', async () => {
  const response = await request(app)
    .post('/api/users')
    .send({ name: 'John Doe', email: 'john.doe', password: '1m02P@SsF0rt!' });
  expect(response.statusCode).toBe(400);
  expect(response.body.message).toBe('Validation error: Validation isEmail on email failed');
});

test('Test if an user can create an account with an invalid name', async () => {
  const response = await request(app)
    .post('/api/users')
    .send({ name: 'John Doe!', email: 'john.doe@grenoble-inp.org', password: '1m02P@SsF0rt!' });
  expect(response.statusCode).toBe(400);
  expect(response.body.message).toBe('Validation error: Validation is on name failed');
});

test('Test if an user can create an account with an already used email', async () => {
  const response = await request(app)
    .post('/api/users')
    .send({ name: 'John Doe', email: 'john.doe@grenoble-inp.org', password:'1m02P@SsF0rt!' });
  expect(response.statusCode).toBe(400);
  expect(response.body.message).toBe('Validation error');
});

//Test route non valide
test('Test if an user can access an invalid route', async () => {
  const response = await request(app)
    .get('/api/invalid')
    .set('x-access-token', 'token');
  expect(response.statusCode).toBe(404);
  expect(response.body.message).toBe('Endpoint Not Found');
});