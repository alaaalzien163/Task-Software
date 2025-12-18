export class FeatureModel {
  constructor({ id, icon, title, description, details, color }) {
    this.id = id;
    this.icon = icon;
    this.title = title;
    this.description = description;
    this.details = details || [];
    this.color = color;
  }

  static create(data) {
    return new FeatureModel(data);
  }

  static createList(featuresData) {
    return featuresData.map(feature => FeatureModel.create(feature));
  }

  toJSON() {
    return {
      id: this.id,
      icon: this.icon,
      title: this.title,
      description: this.description,
      details: this.details,
      color: this.color
    };
  }
}