import React, { useState } from "react";
import { View, Text, TextInput, Image, TouchableOpacity, StyleSheet } from "react-native";

export default function Profile() {
  const [name, setName] = useState("shrinidhi");
  const [email, setEmail] = useState("shri@gmail.com");
  const [phone, setPhone] = useState("9342xxx4xx");

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Image
          source={{ uri:"https://thumbs.dreamstime.com/b/sunrise-over-beach-cancun-beautiful-mexico-40065727.jpg" }}
          style={styles.profileImage}
        />
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.email}>{email}</Text>
      </View>

      <View style={styles.form}>
        <Text style={styles.label}>Shrinidhi</Text>
        <TextInput
          style={styles.input}
          value={name}
          onChangeText={setName}
        />

        <Text style={styles.label}>Email</Text>
        <TextInput
          style={styles.input}
          value={email}
          keyboardType="email-address"
          onChangeText={setEmail}
        />

        <Text style={styles.label}>Phone</Text>
        <TextInput
          style={styles.input}
          value={phone}
          keyboardType="phone-pad"
          onChangeText={setPhone}
        />

        <TouchableOpacity style={styles.saveBtn}>
          <Text style={styles.saveText}>Save Profile</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#e1f3d6ff",
  },
  header: {
    alignItems: "center",
    marginTop: 40,
    marginBottom: 20,
  },
  profileImage: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 15,
  },
  name: {
    fontSize: 22,
    fontWeight: "bold",
  },
  email: {
    color: "gray",
  },
  form: {
    paddingHorizontal: 25,
  },
  label: {
    fontSize: 15,
    marginTop: 15,
    color: "#555",
  },
  input: {
    backgroundColor: "white",
    padding: 12,
    borderRadius: 8,
    marginTop: 5,
    fontSize: 16,
  },
  saveBtn: {
    backgroundColor: "#007BFF",
    padding: 15,
    borderRadius: 10,
    marginTop: 25,
    alignItems: "center",
  },
  saveText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },
});
// import React, { useState } from "react";
// import { View, Text, TextInput, Image, TouchableOpacity, StyleSheet } from "react-native";
// import * as ImagePicker from "expo-image-picker";

// export default function Profile() {
//   const [image, setImage] = useState("https://i.pravatar.cc/150");

//   const pickImage = async () => {
//     // Ask permission
//     const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
//     if (!permission.granted) {
//       alert("Permission needed to access photos");
//       return;
//     }

//     // Open gallery
//     let result = await ImagePicker.launchImageLibraryAsync({
//       mediaTypes: ImagePicker.MediaTypeOptions.Images,
//       allowsEditing: true,
//       aspect: [1, 1],
//       quality: 1,
//     });

//     if (!result.canceled) {
//       setImage(result.assets[0].uri); // Set new image
//     }
//   };

//   return (
//     <View style={styles.container}>
//       <TouchableOpacity onPress={pickImage}>
//         <Image source={{ uri: image }} style={styles.profileImage} />
//       </TouchableOpacity>

//       <Text style={styles.tap}>Tap image to change</Text>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     justifyContent: "center",
//     alignItems: "center",
//   },
//   profileImage: {
//     width: 150,
//     height: 150,
//     borderRadius: 75,
//     marginBottom: 20,
//   },
//   tap: {
//     color: "gray",
//     fontSize: 14,
//   },
// });
