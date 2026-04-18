import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const App = () => {
  return (
    <ScrollView 
     
    contentContainerStyle={{gap:10}}//used for gap in scrollview
     style={styles.container}>
      <view style={styles.box1}></view>
      <view style={styles.box2}></view>
      <view style={styles.box3}></view>


      /*<view style={styles.box1}></view>
      <view style={styles.box2}></view>
      <view style={styles.box3}></view>
      <view style={styles.box1}></view>
      <view style={styles.box2}></view>
      <view style={styles.box3}></view>
      <view style={styles.box1}></view>
      <view style={[{styles.box2},{backgroundColor:"purple"}] }></view>
      <view style={styles.box3}></view>
       <view style={[{styles.box2},{backgroundColor:"skyblue"}]}>*/


        </view>
      <Text>App</Text>
    </ScrollView>
  )
}

export default App

const styles = StyleSheet.create({
  container:{
    flex:1,
    backgroundColor:"black",
    flexDirection:"column",
    justifyContent:"center",
    //justifyContent:"space-between",
    //justifyContent:"space-around",
    //justifyContent:"space-evenly",
    //alignItems:"center"(yeh wrapper pr kaam nhi krta instead use alignContent)
    alignContent:"center"//all properties of alignitems
    //alignItems:"stretch" (if height not in 1 box)
    flexWrap:"wrap"//taaki shrinkin krke fit naa kre yeh
    //gap:10 (scrollview mein nhi chlta)
    
  },
//understanding flex
  box1:{
    width:80,
    height:80,
   
    backgroundColor:"red",
    flexDirection:"row",
    borderRadius:50,
   // alignSelf:"flex-start"//parent ki property overwrite krdeta
  },
  box2:{
      width:80,
    height:80,
     borderRadius:50,
    //backgroundColor:"yellow",
    //flexGrow:1 same functionality can be achieved by flex,
  },
  box3:{
      width:80,
    height:80,
    borderRadius:50,
    backgroundColor:"green",
  },


})