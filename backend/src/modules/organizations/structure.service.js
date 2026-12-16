import Organization from "../../models/Organization.js";
import Entity from "../../models/Entity.js";
import BusinessUnit from "../../models/BusinessUnit.js";
import Project from "../../models/Project.js";

const models = {
  organizations: Organization,
  entities: Entity,
  businessUnits: BusinessUnit,
  projects: Project,
};

const allowedFields = {
  organizations: [
    "name", "code", "email", "phone", "address",
    "country", "currency", "status",
  ],
  entities: [
    "name", "code", "description", "address", "country", "status",
  ],
  businessUnits: [
    "name", "code", "description", "manager", "status",
  ],
  projects: [
    "name", "code", "description", "startDate",
    "endDate", "budget", "status",
  ],
};

const validateRelations = async (type, data) => {
  if (type === "organizations") return;

  const organization = await Organization.findById(data.organization);

  if (!organization) {
    throw new Error("Organisation introuvable.");
  }

  if (type === "entities") return;

  const entity = await Entity.findOne({
    _id: data.entity,
    organization: data.organization,
  });

  if (!entity) {
    throw new Error("Entité introuvable dans cette organisation.");
  }

  if (type === "businessUnits") return;

  const businessUnit = await BusinessUnit.findOne({
    _id: data.businessUnit,
    entity: data.entity,
    organization: data.organization,
  });

  if (!businessUnit) {
    throw new Error("Unité opérationnelle introuvable dans cette entité.");
  }
};

export const createStructure = async (type, data, userId) => {
  const Model = models[type];

  if (!Model) throw new Error("Type de structure invalide.");

  await validateRelations(type, data);

  const payload = {
    createdBy: userId,
  };

  for (const field of allowedFields[type]) {
    if (data[field] !== undefined) {
      payload[field] = data[field];
    }
  }

  if (type !== "organizations") {
    payload.organization = data.organization;
  }

  if (type === "businessUnits" || type === "projects") {
    payload.entity = data.entity;
  }

  if (type === "projects") {
    payload.businessUnit = data.businessUnit;
  }

  return Model.create(payload);
};

export const getStructures = async (type, filters = {}) => {
  const Model = models[type];

  if (!Model) throw new Error("Type de structure invalide.");

  const query = {};

  if (type !== "organizations" && filters.organization) {
    query.organization = filters.organization;
  }

  if (filters.entity && ["businessUnits", "projects"].includes(type)) {
    query.entity = filters.entity;
  }

  if (filters.businessUnit && type === "projects") {
    query.businessUnit = filters.businessUnit;
  }

  if (filters.status) {
    query.status = filters.status;
  }

  return Model.find(query)
    .populate("createdBy", "firstName lastName email")
    .sort({ createdAt: -1 });
};

export const getStructureById = async (type, id) => {
  const Model = models[type];

  if (!Model) throw new Error("Type de structure invalide.");

  const item = await Model.findById(id);

  if (!item) throw new Error("Élément introuvable.");

  return item;
};

export const updateStructure = async (type, id, data) => {
  const Model = models[type];

  if (!Model) throw new Error("Type de structure invalide.");

  const item = await Model.findById(id);

  if (!item) throw new Error("Élément introuvable.");

  // Les relations ne peuvent pas être déplacées par une simple modification.
  const fields = allowedFields[type];

  for (const field of fields) {
    if (data[field] !== undefined) {
      item[field] = data[field];
    }
  }

  await item.save();

  return item;
};