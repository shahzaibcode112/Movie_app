import React from 'react'
import { Dimensions, View ,Text } from 'react-native'
import * as Progress from 'react-native-progress';
import { theme } from '../theme/styles';
var { width, height } = Dimensions.get("window");
const Loading = () => {
  return (
    <View style={{width,height}} className=" absolute flex-row justify-center items-center">
      <Progress.CircleSnail color={[theme.background]}
        size={160}
        thickness={12}   />
    </View>
  )
}

export default Loading