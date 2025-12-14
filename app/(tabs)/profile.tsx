import {View, Text, Alert} from 'react-native'
import { useState } from 'react';
import CustomButton from '@/components/CustomButton';
import seed from '@/lib/seed';

const Profile = () => {
    const [isSeeding, setIsSeeding] = useState(false);

    const handleSeed = async () => {
        try {
            setIsSeeding(true);
            await seed();
            Alert.alert('Success', 'Database seeded successfully! Reload the app to see menu items.');
        } catch (error: any) {
            Alert.alert('Error', error.message || 'Failed to seed database');
        } finally {
            setIsSeeding(false);
        }
    };

    return (
        <View className="flex-1 justify-center items-center p-5 bg-white">
            <Text className="text-2xl font-bold mb-4">Profile</Text>
            
            <View className="w-full max-w-sm">
                <CustomButton
                    title="Seed Database"
                    onPress={handleSeed}
                    isLoading={isSeeding}
                    style="bg-primary mt-4"
                />
                <Text className="text-sm text-center mt-2 text-gray-500">
                    Click to populate database with sample menu items
                </Text>
            </View>
        </View>
    )
}

export default Profile
