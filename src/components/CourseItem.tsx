import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

export default function CourseItem({ course, onPress }: { course: any; onPress: (course: any) => void }) {
    return (
        <TouchableOpacity onPress={() => onPress(course)} style={styles.container}>
            <Text style={styles.title}>{course.title}</Text>
            <Text style={styles.desc}>{course.description}</Text>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    container: { padding: 12, borderBottomWidth: 1, borderBottomColor: '#eee' },
    title: { fontSize: 16, fontWeight: '600' },
    desc: { fontSize: 14, color: '#666', marginTop: 6 }
});
