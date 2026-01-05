// SettingsComponent.jsx
import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Switch } from 'react-native';
import { settingsData } from '../../data/settingsData';

export default function SettingsComponent() {
    // Keep track of toggle states dynamically
    const [toggleStates, setToggleStates] = useState(
        settingsData.reduce((acc, item) => {
            if (item.type === 'toggle') acc[item.id] = true; // default ON
            return acc;
        }, {})
    );

    const handleToggle = (id) => {
        setToggleStates(prev => ({ ...prev, [id]: !prev[id] }));
    };

    // Group items by section
    const grouped = settingsData.reduce((acc, item) => {
        if (!acc[item.section]) acc[item.section] = [];
        acc[item.section].push(item);
        return acc;
    }, {});

    return (
        <ScrollView contentContainerStyle={{ paddingBottom: 50 }}>
            {Object.keys(grouped).map((section) => (
                <View key={section} className="mb-6">
                    <Text className="text-gray-400 text-xs px-3 mb-2">{section}</Text>
                    {grouped[section].map((item) => (
                        <View
                            key={item.id}
                            className="flex-row justify-between items-center  px-3 py-4 mb-1 rounded-xl"
                        >
                            <TouchableOpacity
                                disabled={item.type === 'toggle'}
                                onPress={() => console.log(`Clicked ${item.label}`)}
                                className="flex-1"
                            >
                                <Text className="text-white text-base">{item.label}</Text>
                            </TouchableOpacity>

                            {item.type === 'toggle' && (
                                <Switch
                                    value={toggleStates[item.id]}
                                    onValueChange={() => handleToggle(item.id)}
                                    trackColor={{ false: '#767577', true: '#3b82f6' }}
                                    thumbColor={toggleStates[item.id] ? '#fff' : '#f4f3f4'}
                                />
                            )}
                        </View>
                    ))}
                </View>
            ))}
        </ScrollView>
    );
}
