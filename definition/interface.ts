export interface ILink {
  _id: string | unknown;
  title: string;
  destinationURL: string;
  code: string;
  createdAt: Date;
  updatedAt: Date;
}
