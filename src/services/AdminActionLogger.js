export class AdminActionLogger {
  constructor(em) {
    this.em = em;
  }

  async log(adminId, actionType, targetuserId) {
    const log = this.em.create('AdminActionLog', {
      adminId,
      actionType,
      targetuserId
    });
    await this.em.persistAndFlush(log);
  }
}