import { Pressable, Text, StyleSheet } from 'react-native';
import { Todo } from './Todo';

type Props = {
  task: Todo;
  onToggle: (id: string) => void;
  onRemove: (id: string) => void;
};

export default function TodoItem({ task, onToggle, onRemove }: Props) {
    return (
        <Pressable
            onPress={() => onToggle(task.id)}
            style={styles.row}
        >
            <Text
                style={[
                    styles.text,
                    task.done && styles.doneText,
                ]}
            >
                {task.text}
            </Text>
            <Pressable
                onPress={() => onRemove(task.id)}
                style={styles.removeButton}
            >
                <Text style={styles.removeButtonText}>Remove</Text>
            </Pressable>
        </Pressable>
    );
}


const styles = StyleSheet.create({
  row: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderColor: '#ffa9a9',
  },

  text: {
    fontSize: 20,
    flexShrink: 1,           
    marginRight: 8,
  },

  doneText: {
    textDecorationLine: 'line-through',
    color: '#999',
  },

  removeButton: {
    backgroundColor: '#ff6b6b',
    padding: 12,
    borderRadius: 8,
    minWidth: 70,
    
  },

  removeButtonText: {
    color: 'black',
    fontWeight: 'bold',
  },

});
