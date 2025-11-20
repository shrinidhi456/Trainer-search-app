// import { StyleSheet, Text, View } from 'react-native'
// import React from 'react'

// export default function rootlayout() {
//   return (
//     <>
//     <View>
//       <Text>root</Text>
//     </View>
//     </>
//   )
// }

// const styles = StyleSheet.create({})
// import FontAwesome from '@expo/vector-icons/FontAwesome';
// import { Tabs } from 'expo-router';

// export default function RouteLayout() {
//   return (
//     <Tabs screenOptions={{ tabBarActiveTintColor: 'blue' }}>
//       <Tabs.Screen
//         name="projects"
//         options={{
//           title: 'projects',
//           tabBarIcon: ({ color }) => <FontAwesome size={28} name="th-large" color={color} />,
//         }}
//       />
//       <Tabs.Screen
//         name="contact"
//         options={{
//           title: 'contact',
//           tabBarIcon: ({ color }) => <FontAwesome size={28} name="phone" color={color} />,
//         }}
//       />
//     </Tabs>
//   );
// }
import FontAwesome from '@expo/vector-icons/FontAwesome';
import { Tabs } from 'expo-router';

export default function RootLayout() {
  return (
    <Tabs screenOptions={{ tabBarActiveTintColor: 'blue' }}>
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ color }) => <FontAwesome size={28} name="home" color={color} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'profile',
          tabBarIcon: ({ color }) => <FontAwesome size={28} name="user" color={color} />,
        }}
      />
     
      <Tabs.Screen
        name="projects"
        options={{
          title: 'Projects',
          tabBarIcon: ({ color }) => <FontAwesome size={28} name="th-large" color={color} />,
        }}
      />
      <Tabs.Screen
        name="contact"
        options={{
          title: 'Contact',
          tabBarIcon: ({ color }) => <FontAwesome size={28} name="phone" color={color} />,
        }}
      />
    </Tabs>
  );
}
