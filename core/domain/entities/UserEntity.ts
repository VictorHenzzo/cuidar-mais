export class UserEntity {
    constructor(
        public readonly id: string,
        public readonly email: string,
        public readonly name: string | null,
        public readonly picture: string | null // base64
    ) { }
}
