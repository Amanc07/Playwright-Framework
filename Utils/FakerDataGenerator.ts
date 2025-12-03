import { faker } from '@faker-js/faker';

/**
 * Realistic fake data generator using Faker.js
 * Use this for more realistic test data instead of random strings
 */
export class FakerDataGenerator {

    /**
     * Generate realistic full name without prefixes
     * @returns Full name (e.g., "John Smith")
     */
    static randomFullName(): string {
        return `${faker.person.firstName()} ${faker.person.lastName()}`;
    }

    /**
     * Generate realistic email address
     * @returns Email (e.g., "john.smith@example.com")
     */
    static randomEmail(): string {
        return faker.internet.email().toLowerCase();
    }

    /**
     * Generate random 10-digit phone number
     * @returns Phone number (e.g., "5551234567") - always 10 digits
     */
    static randomPhone(): string {
        return faker.string.numeric(10);
    }

    /**
     * Generate realistic street address in Madison, WI
     * @returns Street address (e.g., "123 Main Street, Madison, WI 10001")
     */
    static randomAddress(): string {
        return `${faker.string.numeric(3)}, Madison, WI, ${faker.string.numeric(5)}`;
    }

    /**
     * Generate realistic farm name
     * @returns Farm name (e.g., "Green Valley Farm")
     */
    static randomFarmName(): string {
        const adjectives = ['Green', 'Sunny', 'Golden', 'Valley', 'River', 'Oak', 'Maple', 'Pine', 'Red', 'Blue'];
        const nouns = ['Valley', 'Meadow', 'Hill', 'Ridge', 'Creek', 'Field', 'Acres', 'Ranch', 'Farm', 'Grove'];
        const adjective = adjectives[Math.floor(Math.random() * adjectives.length)];
        const noun = nouns[Math.floor(Math.random() * nouns.length)];
        return `${adjective} ${noun} Farm`;
    }

    /**
     * Generate realistic hauler company name
     * @returns Hauler name (e.g., "Smith Hauling Services")
     */
    static randomHauler(): string {
        return `${faker.company.name()} Hauler`;
    }

    /**
     * Generate realistic applicator company name
     * @returns Applicator name (e.g., "Johnson Application Services")
     */
    static randomApplicator(): string {
        return `${faker.company.name()} Applicator`;
    }

    /**
     * Generate realistic company name (for vendors)
     * @returns Company name (e.g., "ABC Corporation")
     */
    static randomCompanyName(): string {
        return faker.company.name();
    }

    /**
     * Generate alphanumeric string (using Faker)
     * Alternative to RandomDataGenerator.randomString() for more realistic data
     * @param length Length of string (default: 8)
     * @returns Random string (e.g., "aBcD1234")
     */
    static randomString(length: number = 8): string {
        return faker.string.alphanumeric(length);
    }
}
