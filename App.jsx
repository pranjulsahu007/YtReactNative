import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const App = () => {
  return (
    <View style={styles.container}>
      <view style={{width:"50%",height:200,backgroundColor:'red'}}></view>
      <Text>App</Text>
    </View>
  )
}

export default App

const styles = StyleSheet.create({
  container:{
    width:"100%",
    height:"100%",
    backgroundColor:"#dadada"

  }

})