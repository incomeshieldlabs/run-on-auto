import {
  ActivityRecord,
  AssessmentRecord,
  Company,
  ConsultantSessionRecord,
  ContactRecord,
  OpportunityRecord,
  RoadmapRecord,
  TaskRecord,
} from "@/lib/operations-hub/types";
import {
  readOperationsHubStorage,
  writeOperationsHubStorage,
} from "@/lib/operations-hub/storage";

export interface CompanyRepository {
  create(company: Company): Promise<Company>;
  update(company: Company): Promise<Company>;
  list(): Promise<Company[]>;
  getById(id: string): Promise<Company | null>;
  findByName(name: string): Promise<Company | null>;
  findByDomain(domain: string): Promise<Company | null>;
}

export interface ContactRepository {
  create(contact: ContactRecord): Promise<ContactRecord>;
  update(contact: ContactRecord): Promise<ContactRecord>;
  list(): Promise<ContactRecord[]>;
  getById(id: string): Promise<ContactRecord | null>;
  listByCompany(companyId: string): Promise<ContactRecord[]>;
  findByEmail(email: string): Promise<ContactRecord | null>;
}

export interface OpportunityRepository {
  create(opportunity: OpportunityRecord): Promise<OpportunityRecord>;
  update(opportunity: OpportunityRecord): Promise<OpportunityRecord>;
  list(): Promise<OpportunityRecord[]>;
  getById(id: string): Promise<OpportunityRecord | null>;
  listByCompany(companyId: string): Promise<OpportunityRecord[]>;
}

export interface TaskRepository {
  create(task: TaskRecord): Promise<TaskRecord>;
  update(task: TaskRecord): Promise<TaskRecord>;
  list(): Promise<TaskRecord[]>;
  getById(id: string): Promise<TaskRecord | null>;
}

export interface ActivityRepository {
  create(activity: ActivityRecord): Promise<ActivityRecord>;
  list(): Promise<ActivityRecord[]>;
}

export interface RoadmapRepository {
  create(roadmap: RoadmapRecord): Promise<RoadmapRecord>;
  listByCompany(companyId: string): Promise<RoadmapRecord[]>;
}

export interface AssessmentRepository {
  create(assessment: AssessmentRecord): Promise<AssessmentRecord>;
  listByCompany(companyId: string): Promise<AssessmentRecord[]>;
}

export interface ConsultantSessionRepository {
  create(session: ConsultantSessionRecord): Promise<ConsultantSessionRecord>;
  listByCompany(companyId: string): Promise<ConsultantSessionRecord[]>;
}

class LocalJsonCompanyRepository implements CompanyRepository {
  async create(company: Company) {
    const storage = await readOperationsHubStorage();
    storage.companies.unshift(company);
    await writeOperationsHubStorage(storage);
    return company;
  }

  async update(company: Company) {
    const storage = await readOperationsHubStorage();
    storage.companies = storage.companies.map((item) => (item.id === company.id ? company : item));
    await writeOperationsHubStorage(storage);
    return company;
  }

  async list() {
    return (await readOperationsHubStorage()).companies;
  }

  async getById(id: string) {
    return (await readOperationsHubStorage()).companies.find((item) => item.id === id) ?? null;
  }

  async findByName(name: string) {
    return (
      (await readOperationsHubStorage()).companies.find(
        (item) => item.name.toLowerCase() === name.toLowerCase(),
      ) ?? null
    );
  }

  async findByDomain(domain: string) {
    return (
      (await readOperationsHubStorage()).companies.find(
        (item) => item.profile.primaryDomain?.toLowerCase() === domain.toLowerCase(),
      ) ?? null
    );
  }
}

class LocalJsonContactRepository implements ContactRepository {
  async create(contact: ContactRecord) {
    const storage = await readOperationsHubStorage();
    storage.contacts.unshift(contact);
    await writeOperationsHubStorage(storage);
    return contact;
  }

  async update(contact: ContactRecord) {
    const storage = await readOperationsHubStorage();
    storage.contacts = storage.contacts.map((item) => (item.id === contact.id ? contact : item));
    await writeOperationsHubStorage(storage);
    return contact;
  }

  async list() {
    return (await readOperationsHubStorage()).contacts;
  }

  async getById(id: string) {
    return (await readOperationsHubStorage()).contacts.find((item) => item.id === id) ?? null;
  }

  async listByCompany(companyId: string) {
    return (await readOperationsHubStorage()).contacts.filter((item) => item.companyId === companyId);
  }

  async findByEmail(email: string) {
    return (
      (await readOperationsHubStorage()).contacts.find(
        (item) => item.email.toLowerCase() === email.toLowerCase(),
      ) ?? null
    );
  }
}

class LocalJsonOpportunityRepository implements OpportunityRepository {
  async create(opportunity: OpportunityRecord) {
    const storage = await readOperationsHubStorage();
    storage.opportunities.unshift(opportunity);
    await writeOperationsHubStorage(storage);
    return opportunity;
  }

  async update(opportunity: OpportunityRecord) {
    const storage = await readOperationsHubStorage();
    storage.opportunities = storage.opportunities.map((item) =>
      item.id === opportunity.id ? opportunity : item,
    );
    await writeOperationsHubStorage(storage);
    return opportunity;
  }

  async list() {
    return (await readOperationsHubStorage()).opportunities;
  }

  async getById(id: string) {
    return (await readOperationsHubStorage()).opportunities.find((item) => item.id === id) ?? null;
  }

  async listByCompany(companyId: string) {
    return (await readOperationsHubStorage()).opportunities.filter(
      (item) => item.companyId === companyId,
    );
  }
}

class LocalJsonTaskRepository implements TaskRepository {
  async create(task: TaskRecord) {
    const storage = await readOperationsHubStorage();
    storage.tasks.unshift(task);
    await writeOperationsHubStorage(storage);
    return task;
  }

  async update(task: TaskRecord) {
    const storage = await readOperationsHubStorage();
    storage.tasks = storage.tasks.map((item) => (item.id === task.id ? task : item));
    await writeOperationsHubStorage(storage);
    return task;
  }

  async list() {
    return (await readOperationsHubStorage()).tasks;
  }

  async getById(id: string) {
    return (await readOperationsHubStorage()).tasks.find((item) => item.id === id) ?? null;
  }
}

class LocalJsonActivityRepository implements ActivityRepository {
  async create(activity: ActivityRecord) {
    const storage = await readOperationsHubStorage();
    storage.activities.unshift(activity);
    await writeOperationsHubStorage(storage);
    return activity;
  }

  async list() {
    return (await readOperationsHubStorage()).activities;
  }
}

class LocalJsonRoadmapRepository implements RoadmapRepository {
  async create(roadmap: RoadmapRecord) {
    const storage = await readOperationsHubStorage();
    storage.roadmaps.unshift(roadmap);
    await writeOperationsHubStorage(storage);
    return roadmap;
  }

  async listByCompany(companyId: string) {
    return (await readOperationsHubStorage()).roadmaps.filter((item) => item.companyId === companyId);
  }
}

class LocalJsonAssessmentRepository implements AssessmentRepository {
  async create(assessment: AssessmentRecord) {
    const storage = await readOperationsHubStorage();
    storage.assessments.unshift(assessment);
    await writeOperationsHubStorage(storage);
    return assessment;
  }

  async listByCompany(companyId: string) {
    return (await readOperationsHubStorage()).assessments.filter(
      (item) => item.companyId === companyId,
    );
  }
}

class LocalJsonConsultantSessionRepository implements ConsultantSessionRepository {
  async create(session: ConsultantSessionRecord) {
    const storage = await readOperationsHubStorage();
    storage.consultantSessions.unshift(session);
    await writeOperationsHubStorage(storage);
    return session;
  }

  async listByCompany(companyId: string) {
    return (await readOperationsHubStorage()).consultantSessions.filter(
      (item) => item.companyId === companyId,
    );
  }
}

export const companyRepository: CompanyRepository = new LocalJsonCompanyRepository();
export const contactRepository: ContactRepository = new LocalJsonContactRepository();
export const opportunityRepository: OpportunityRepository = new LocalJsonOpportunityRepository();
export const taskRepository: TaskRepository = new LocalJsonTaskRepository();
export const activityRepository: ActivityRepository = new LocalJsonActivityRepository();
export const roadmapRepository: RoadmapRepository = new LocalJsonRoadmapRepository();
export const assessmentRepository: AssessmentRepository = new LocalJsonAssessmentRepository();
export const consultantSessionRepository: ConsultantSessionRepository =
  new LocalJsonConsultantSessionRepository();
