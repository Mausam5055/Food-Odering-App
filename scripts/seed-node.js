const { Client, Databases, ID, Storage } = require('node-appwrite');
require('dotenv').config();

const client = new Client();

client
    .setEndpoint(process.env.EXPO_PUBLIC_APPWRITE_ENDPOINT)
    .setProject(process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID)
    .setKey(process.env.APPWRITE_API_KEY); // You'll need to add this to .env

const databases = new Databases(client);
const storage = new Storage(client);

const appwriteConfig = {
    endpoint: process.env.EXPO_PUBLIC_APPWRITE_ENDPOINT,
    projectId: process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID,
    databaseId: process.env.EXPO_PUBLIC_APPWRITE_DATABASE_ID,
    bucketId: process.env.EXPO_PUBLIC_APPWRITE_BUCKET_ID,
    categoriesCollectionId: process.env.EXPO_PUBLIC_APPWRITE_CATEGORIES_COLLECTION_ID,
    customizationsCollectionId: process.env.EXPO_PUBLIC_APPWRITE_CUSTOMIZATIONS_COLLECTION_ID,
    menuCollectionId: process.env.EXPO_PUBLIC_APPWRITE_MENU_COLLECTION_ID,
    menuCustomizationsCollectionId: process.env.EXPO_PUBLIC_APPWRITE_MENU_CUSTOMIZATIONS_COLLECTION_ID,
};

const dummyData = require('../lib/data.ts');

async function seed() {
    console.log('🌱 Starting seeding process...\n');
    
    try {
        // For now, let's just create categories and one sample item
        console.log('📂 Creating categories...');
        
        const category = await databases.createDocument(
            appwriteConfig.databaseId,
            appwriteConfig.categoriesCollectionId,
            ID.unique(),
            { name: 'Burgers', description: 'Juicy grilled burgers' }
        );
        
        console.log('✅ Created category:', category.name);
        console.log('\n✅ Seeding completed!');
        console.log('Refresh your app to see the changes.');
        
    } catch (error) {
        console.error('❌ Error:', error.message);
        throw error;
    }
}

seed()
    .then(() => process.exit(0))
    .catch((error) => {
        console.error(error);
        process.exit(1);
    });
