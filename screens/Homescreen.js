import { StatusBar } from "expo-status-bar";
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  Platform,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import {
  Bars3CenterLeftIcon,
  MagnifyingGlassIcon,
} from "react-native-heroicons/outline";
import { styles } from "../theme/styles";
import TrendingMoives from "../components/TrendingMoives";
import Movieslist from "../components/Movieslist";
import { useNavigation } from "@react-navigation/native";
import Loading from "../components/Loading";
import { gettopratedmoives, gettrendingmovies, getupcoimingmovies } from "../api/movies";

const ios = Platform.OS === "ios";
const Homescreen = ({route}) => {
  const navigation = useNavigation();
  const [trending, setTrending] = useState([]);
  const [upcoming, setUpcoming] = useState([]);
  const [toprated, settoprated] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(()=>{
    fetchtrendingmovies();
    fetchupcomingmovies();
    fetchtopratedmovies();
  },[])

  const fetchtrendingmovies = async () => {
    const data = await gettrendingmovies();
    if (data && data.results) setTrending(data.results);
    setLoading(false);
  }
  const fetchupcomingmovies = async () => {
    const data = await getupcoimingmovies();
    if (data && data.results) setUpcoming(data.results);
    
  }
  const fetchtopratedmovies = async () => {
    const data = await gettopratedmoives();
    if (data && data.results) settoprated(data.results);
  }
  return (
    <View className="flex-1 bg-neutral-800">
      {/* Search bat and logo */}
      <SafeAreaView className={ios ? "-mb-2" : "mb-3"}>
        <StatusBar style="light" />
        <View className="flex-row justify-between items-center mx-4">
          <Bars3CenterLeftIcon size="30" strokeWidth={2} color="white" />
          <Text className="text-white text-3xl font-bold">
            <Text style={styles.text}>M</Text>ovies
          </Text>
          <TouchableOpacity>
            <MagnifyingGlassIcon
              onPress={() => navigation.navigate("Search")}
              size="30"
              strokeWidth={2}
              color="white"
            />
          </TouchableOpacity>
        </View>
      </SafeAreaView>
      { loading ? (
       <Loading/>
      ) : (
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 10 }}
        >
          {/* Trending movies */}
          {trending.length > 0 && <TrendingMoives data={trending} /> } 
          {/* Upcoming movies */}
          <Movieslist title="Upcoming " data={upcoming}  />
          {/* Top rated movies */}
          <Movieslist title="Top Rated " data={toprated}  />
        </ScrollView>
      )}
    </View>
  );
};

export default Homescreen;
