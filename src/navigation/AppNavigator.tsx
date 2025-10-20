import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import CourseListScreen from '../screens/CourseListScreen';
import QuizScreen from '../screens/QuizScreen';
import QuizSummaryScreen from '../screens/QuizSummaryScreen';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
    return (
        <Stack.Navigator initialRouteName="Courses">
            <Stack.Screen name="Courses" component={CourseListScreen} />
            <Stack.Screen name="Quiz" component={QuizScreen} />
            <Stack.Screen name="Summary" component={QuizSummaryScreen} />
        </Stack.Navigator>
    );
}
