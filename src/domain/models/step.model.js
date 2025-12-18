export class StepModel {
  constructor({ id, number, title, description, icon, details }) {
    this.id = id;
    this.number = number;
    this.title = title;
    this.description = description;
    this.icon = icon;
    this.details = details || [];
  }

  static create(data) {
    return new StepModel(data);
  }

  static createList(stepsData) {
    return stepsData.map(step => StepModel.create(step));
  }

  toJSON() {
    return {
      id: this.id,
      number: this.number,
      title: this.title,
      description: this.description,
      icon: this.icon,
      details: this.details
    };
  }
}