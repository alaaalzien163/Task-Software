export class ReviewModel {
  constructor({ id, name, role, company, avatar, review, rating, date }) {
    this.id = id;
    this.name = name;
    this.role = role;
    this.company = company;
    this.avatar = avatar;
    this.review = review;
    this.rating = rating;
    this.date = date;
  }

  static create(data) {
    return new ReviewModel(data);
  }

  static createList(reviewsData) {
    return reviewsData.map(review => ReviewModel.create(review));
  }

  getStars() {
    return '★'.repeat(this.rating);
  }

  getInitials() {
    return this.avatar || this.name.split(' ').map(n => n[0]).join('').toUpperCase();
  }

  toJSON() {
    return {
      id: this.id,
      name: this.name,
      role: this.role,
      company: this.company,
      avatar: this.avatar,
      review: this.review,
      rating: this.rating,
      date: this.date,
      stars: this.getStars(),
      initials: this.getInitials()
    };
  }
}