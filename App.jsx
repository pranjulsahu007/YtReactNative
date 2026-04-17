//rnfes
import { StyleSheet, Text, View , Image, TouchableOpacity, Pressable } from 'react-native'
import React from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'

const App = () => {
 

  return (

    <SafeAreaView style={style.container}>
      <Text style={styles.text}>Hello bhaiyon!!!</Text>


      <Image 
          source={{uri:"https://theeburgerdude.com/vegan-chocolate-chunk-cookies/"}}
          styles= {{width:200, height:300}}/>

     <Pressable style={styles.button}>
      <Text style={styles.buttontext}> Press Me </Text>
     </Pressable>


    
    </SafeAreaView>
  )
}

export default App

const styles = StyleSheet.create({

  container: {
         width:"100%",
         height:"100%",
         backgroundColor:"#ffffff"
         padding:20,
         gap:10,
      }
  text: {
        color:"Black",
        fondSize:20,
        fontWeight:"bold",
  }
  button:{
         padding:"10",
         backgroundColor:"#666",
         width:100,
         padding:10,
         //paddingHorizontal:10
         justifyContent:"center" ,
         alignItems:"center",
         marginTop:10
         borderRadius:50,
         borderWidth:6,
         borderColor:"red"

  }
  buttontext: {
   color:"white",
   fontWeight:"400",
   fontSize:16,

  }

})