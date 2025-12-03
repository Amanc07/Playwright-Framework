export class RandomDataGenerator {

    static randomString(length: number = 8): string {
        const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ';
        let result = '';
        for (let i = 0; i < length; i++) {
            result += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        return result;
    }

    static randomNumber(length: number = 10): string {
        const digits = '0123456789';
        let result = '';
        for (let i = 0; i < length; i++) {
            result += digits.charAt(Math.floor(Math.random() * digits.length));
        }
        return result;
    }

    static randomEmail(length: number = 8): string {
        return `${this.randomString(length).toLowerCase()}@yopmail.com`;
    }

    static randomFirstName(length: number = 6): string {
        return this.randomString(length);
    }

    static randomLastName(length: number = 6): string {
        return this.randomString(length);
    }

    static randomPhone(length: number = 10): string {
        const remainingLength = length - 3 > 0 ? length - 3 : 0;
        return '202' + this.randomNumber(remainingLength);
    }

    static randomFullName(firstNameLength: number = 6, lastNameLength: number = 6): string {
        return `${this.randomFirstName(firstNameLength)} ${this.randomLastName(lastNameLength)}`;
    }

    static randomHauler(firstNameLength: number = 2): string {
        return `Hauler${this.randomString(firstNameLength)}`;
    }

     static randomApplicator(firstNameLength: number = 2): string {
        return `Applicator${this.randomString(firstNameLength)}`;
    }

    /**
     * Generate a random date within the past year (not future, not older than 4 years)
     * Returns date in MM/DD/YYYY format
     * @param daysAgo Optional: specific number of days in the past (default: random between 30-365 days)
     */
    static randomDate(daysAgo?: number): string {
        const today = new Date();
        const daysInPast = daysAgo || Math.floor(Math.random() * 335) + 30; // Random between 30-365 days ago
        const randomDate = new Date(today.getTime() - (daysInPast * 24 * 60 * 60 * 1000));

        const month = String(randomDate.getMonth() + 1).padStart(2, '0');
        const day = String(randomDate.getDate()).padStart(2, '0');
        const year = randomDate.getFullYear();

        return `${month}/${day}/${year}`;
    }
}
