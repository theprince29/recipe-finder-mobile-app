
import {Component} from 'react';
import { View,Text, Button } from 'react-native';

class Counter extends Component {
    constructor(props) {
        super(props);
        console.log("Counter props constructor:", props);
        this.state = {
            count: 0
    
        };
    }
    static getDerivedStateFromProps(props, state) {
        console.log("Counter getDerivedStateFromProps:", props, state);
        return null;
    }

    shouldComponentUpdate(nextProps, nextState) {
        console.log("Counter shouldComponentUpdate:", nextProps, nextState);
        return true;
    }

    componentDidMount(){
        console.log("Counter mounted");
    }

    componentDidUpdate(prevProps, prevState){
        console.log("Counter updated from componentDidUpdate", prevState, "to", this.state);
    }

    getSnapshotBeforeUpdate(prevProps, prevState){
        console.log("Counter getSnapshotBeforeUpdate:", prevState, this.state);
        return null;
    }

    componentWillUnmount(){
        console.log("Counter will unmount");
    }

    incrementCount = () => {
        let updatedCount = this.state.count + 1;
        this.setState({ count: updatedCount });
    };

    render(){
        console.log("Counter render, count:", this.state.count);
        return (
            <View>
                <Text>Count: {this.state.count}</Text>
                <Button title="Increment" onPress={this.incrementCount} />
            </View>
        )
    }
}



export default Counter;
