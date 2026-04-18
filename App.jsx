import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const dummy = [
  { id: 1, name: "Muskan", email: "muskan123", image: "imgaddress" }

]


const App = () => {
  return (
    <View style={styles.container}>

      <FlatList
        data={dummy}
        renderItem={({ item }) => (
          <view style={styles.card}>
            <image style={{ width: 40, height: 40, borderRadius: 50 }} source={{ uri:}} />
            <view style={{ alignItems: "center", justifyContent: "center" }}>
              <text>naam</text>
              <text>email</text>
            </view>
          </view>


        )}

        keyExtractor={item=>item.id}
        ItemSeperatorComponent={<View Style={{height:10}}/>}
        numColumns={3}
        columnWrapperStyle={{gap:10,justifyContent:"space-evenly"}}
        //extraData={} (when you wish that any change in this data renders flatlist again)
        //horizontal
      />



      <Text>App</Text>
    </View>
  )
}

export default App

const styles = StyleSheet.create({
  container: {
    width: "100%",
    height: "100%",
    backgroundColor: "#dadada"
  paddingVertical: 10,
    paddingHorizontal: 20,
    card: {
      width: "100",
      height: "100",
      backgroundColor: "#dadada",
      borderRadius: 10,
      padding: 5,
      alignItems: "center",
      justifyContent: "center"
    }

  })