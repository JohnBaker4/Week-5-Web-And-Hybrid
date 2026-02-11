import { FlatList } from 'react-native';
import TodoItem from './TodoItem';
import { Todo } from './Todo';

type Props = {
  tasks: Todo[];
  onToggle: (id: string) => void;
  onRemove: (id: string) => void;
};

export default function TodoList({ tasks, onToggle, onRemove }: Props) {
    return (
        <FlatList
            data={tasks}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
                <TodoItem task={item} onToggle={onToggle} onRemove={onRemove} />
            )}
        />
    );
}

