import React,{useState,useEffect} from 'react'
import { View,Text, Button } from 'react-native';

const CounterR = () => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("CounterR mounted");
    return () => {
      console.log("CounterR will unmount");
    };
  }, []);

  useEffect(() => {
    console.log("CounterR updated from", count - 1, "to", count);
  }, [count]);

  const incrementCount = () => {
    setCount(count + 1);
  };

  return (
    <View>
      <Text>Count: {count}</Text>
      <Button title="Increment" onPress={incrementCount} />
    </View>
  )
}

export default CounterR