import bcrypt from 'bcrypt';

export class AdminService {
  constructor(userRepository, actionLogger) {
    this.userRepository = userRepository;
    this.actionLogger = actionLogger;
  }

  async approveUser(userId, adminId) {
    await this.userRepository.updateStatus(userId, 'active');
    await this.actionLogger.log(adminId, 'aprrove_user', userId);
  }

  async rejectUser(userId, adminId) {
    await this.userRepository.deleteUser(userId);
    await this.actionLogger.log(adminId, 'reject_user', userId);
  }

  async lockUser(userId, adminId) {
    await this.userRepository.updateStatus(userId, 'locked');
    await this.actionLogger.log(adminId, 'lock_user', userId);
  }

  async unlockUser(userId, adminId) {
    await this.userRepository.updateStatus(userId, 'active');
    await this.actionLogger.log(adminId, 'unlock_user', userId);
  }

  async createAdmin(email, password, adminId) {
    const passwordHash = await bcrypt.hash(password, 10);
    const user = await this.userRepository.createAdmin(email, passwordHash);
    await this.actionLogger.log(adminId, 'create_admin', user.id);
  }
}