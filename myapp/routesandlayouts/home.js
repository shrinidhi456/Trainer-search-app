import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

export default function home() {
  return (
    <View>
      <Text style={styles.heading}>some text</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  headning:{
    fontweight:'bold',
    borderwidth:'cyan',

  }
})