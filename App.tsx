import { useState } from 'react';
import { StyleSheet, Text, TextInput, SafeAreaView, Pressable } from 'react-native';
import TodoList from './components/TodoList';
import { useTodos } from './hooks/useTodos';

export default function App() {
    const { tasks, addTask, toggleTask, removeTask } = useTodos();
    const [text, setText] = useState('');

    return (
        <SafeAreaView style={styles.container}>
            <Text style={styles.title}>Todo List</Text>
            <TextInput
                placeholder="Add a new task"
                keyboardType="default"
                value={text}
                onChangeText={setText}
                style={styles.input}
            />
            <Pressable
                style={styles.button}
                onPress={() => {
                    addTask(text);
                    setText('');
                }}
            >
                <Text style={styles.buttonText}>Add Task</Text>
            </Pressable>
            <TodoList
                tasks={tasks}
                onToggle={toggleTask}
                onRemove={removeTask}
            />
        </SafeAreaView>
    );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: 24,
    marginBottom: 24,
    padding: 16,
    backgroundColor: '#bff3ff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  
  button: {
    backgroundColor: '#ffa9a9',
    padding: 12,
    borderRadius: 8,
  },

  buttonText: {
    fontWeight: 'bold',
  },

  input: {
    borderColor: '#ffa9a9',
    borderWidth: 1,
    borderRadius: 8,
    padding: 8,
    marginBottom: 16,
  }

});