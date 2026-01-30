import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
export const Route = createFileRoute('/')({
  component: App,
})


function App() {

  const [sum, setSum] = useState(0)

  function increment() {
    setSum(sum + 1)
  }

  function decrement() {
    setSum(sum - 1)
  }

  return (
    <>
      <div className=' my-10 mx-auto max-w-[1340px]'>
        <Card className='text-center w-[400px] rounded-4xl'>
          <CardHeader className='space-y-5'>
            <h3 className='text-2xl text-white bg-red-500 p-1 font-semibold w-25 rounded-full text-center'>-10%</h3>

            <img className='size-50 object-contain m-auto' src="/images/airPods.png" alt="" />
            <CardTitle className='text-3xl'>Apple AirPods Pro 2</CardTitle>
            <CardDescription className='flex gap-4 items-center justify-center'>
              <p className='text-3xl font-bold text-black'>$199</p>
              <p className='text-2xl font-bold text-gray-400 line-through'>$290</p>
            </CardDescription>
          </CardHeader>
          <div className='flex gap-3 items-center m-auto justify-center bg-gray-200 w-80 p-1 rounded-full'>
            <Button onClick={decrement} className='text-2xl cursor-pointer bg-gray-200 text-3xl text-gray-700 hover:bg-gray-200'>-</Button>
            <Badge className='py-5 px-10 rounded-2xl text-2xl bg-white text-black'>{sum}</Badge>
            <Button onClick={increment} className='text-2xl cursor-pointer bg-gray-200 text-3xl text-gray-700 hover:bg-gray-200'>+</Button>
          </div>
        </Card>
      </div>
    </>
  )
}
