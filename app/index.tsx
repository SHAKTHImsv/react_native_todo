import { Text, TextInput, View, Button, FlatList } from "react-native";
import { StyleSheet } from "react-native";
import { useState } from "react";

export default function Index() {
  const [todo, setTodo] = useState('');
  const [items, setItems] = useState([]);

  function addItems() {
    if (todo.trim() === "") return;
    setItems([...items, todo]);
    setTodo('');
  }

  function deleteItem(index) {
    const newList = items.filter((_, i) => i !== index);
    setItems(newList);
  }

  return (
    <View style={{ flex: 1 }}>   {/* <-- Added flex:1 */}
      <View style={styles.bar}>
        <Text style={styles.text}>Welcome to the Todo App!</Text>
      </View>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          value={todo}
          onChangeText={(text) => setTodo(text)}
          placeholder="Enter your todo item"
        />
        <Button title="Add Todo" onPress={addItems} />
      </View>

      <View style={styles.taskContainer}>
        <FlatList
          data={items}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item, index }) => (
            <View style={styles.task}>
              <Text style={styles.taskText}>{item}</Text>
              <Button title="DELETE" color="red" onPress={() => deleteItem(index)} />
            </View>
          )}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    backgroundColor: 'blue',
    padding: 10
  },
  text: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 18
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    margin: 10
  },
  input: {
    width: '70%',
    borderColor: 'gray',
    borderWidth: 1,
    padding: 5
  },
  task: {
    backgroundColor: 'grey',
    padding: 10,
    borderRadius: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 15,
    alignItems: 'center'
  },
  taskText: {
    color: 'white',
    fontWeight: "bold"
  },
  taskContainer: {
    padding: 10,
    flex: 1                 
  }
});
