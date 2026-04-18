export interface CurrentUser {
  readonly name: string;
  readonly email: string;
  readonly avatar: string;
  readonly initials: string;
}

export const currentUser: CurrentUser = {
  name: 'Alex Morgan',
  email: 'alex@workspace.local',
  avatar: '',
  initials: 'AM',
};
