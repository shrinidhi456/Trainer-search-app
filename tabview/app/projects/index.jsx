import { StyleSheet, Text, View,ScrollView } from 'react-native'
import React from 'react'

export default function index() {
  return (
    
     <ScrollView>
        <view>
            <Text>
                React-Native
            </Text>
        </view>
        <view>
            <Text>
                MERN Stack
            </Text>
        </view>
        <view>
            <Text>
                Java Full Stack
            </Text>
        </view>
     </ScrollView>
   
  )
}

const styles = StyleSheet.create({
    container:{
        paddinf:10
    }
})