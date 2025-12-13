export class UserRepository {
  constructor(em) {
    this.em = em;
  }

  async findPendingUsers() {
    return await this.em.find('User', {status: 'pending' });
  }

  async updateStatus(userId, status) {
    const user = await this.em.findOneOrFail('User', { id: userId });
    user.status = status;
    await this.em.persistAndFlush(user);
  }

  async deleteUser(userId) {
    const user = await this.em.findOneOrFail('User', { id: userId });
    await this.em.removeAndFlush(user);
  }

  async createAdmin(email, passwordHash) {
    const user = this.em.create('User', {
      email,
      passwordHash,
      role: 'admin',
      status: 'active'
    });
    await this.em.persistAndFlush(user);
    return user;
  }
}