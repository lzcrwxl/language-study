import React from 'react'

export default function DialectIntro() {
  return (
    <div className="space-y-8">
      {/* 顶部标题与简介 */}
      <section className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h1 className="text-2xl font-bold text-gray-900">上海话简介</h1>
        <p className="mt-3 text-gray-700 leading-relaxed">
          上海话，属于汉藏语系—汉语族—吴语—太湖片—苏沪嘉小片。上海市全境的本地语言在历史与地理的影响下形成了多种方言分支，具有丰富的文化内涵与独特的语音系统。
        </p>
      </section>

      {/* 图片与文字说明 */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <img src="/dialect-map.svg" alt="上海方言分布示意图" className="w-full h-auto rounded-md border" />
          <p className="mt-3 text-sm text-gray-600">注：本图为教学示意图，颜色对应不同区域的主要方言。</p>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h2 className="text-xl font-semibold">语言谱系</h2>
          <p className="mt-2 text-gray-700">汉藏语系 → 汉语族 → 吴语 → 太湖片 → 苏沪嘉小片</p>
          <h3 className="mt-4 font-semibold">主要方言（七种）</h3>
          <ul className="mt-2 list-disc list-inside text-gray-700 space-y-1">
            <li>上海市区方言</li>
            <li>浦东方言</li>
            <li>松江方言</li>
            <li>嘉定方言</li>
            <li>崇明方言</li>
            <li>金山方言</li>
            <li>吴江方言</li>
          </ul>
        </div>
      </section>

      {/* 表格分类与数据 */}
      <section className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 overflow-x-auto">
        <h2 className="text-xl font-semibold">方言分类与现状（教学参考）</h2>
        <table className="mt-4 w-full border-collapse">
          <thead>
            <tr className="bg-gray-100 text-left">
              <th className="p-3 border">方言</th>
              <th className="p-3 border">传统范围/主要区域</th>
              <th className="p-3 border">使用/听懂/熟练（万人）</th>
              <th className="p-3 border">态势与预计</th>
            </tr>
          </thead>
          <tbody>
            {/* 市区方言 */}
            <tr>
              <td className="p-3 border">上海市区方言</td>
              <td className="p-3 border">中心城区9区，闵行江川/吴泾，金山石化，宝山大华/吴淞，浦东沿中心城区地带</td>
              <td className="p-3 border">使用900、听懂3000、熟练375</td>
              <td className="p-3 border">整体退化中，近年关注提升；若不挽救预测2075消失</td>
            </tr>
            {/* 浦东方言 */}
            <tr>
              <td className="p-3 border">浦东方言</td>
              <td className="p-3 border">浦东（除沿市区地带）、南汇全境、闵行浦江、奉贤东部</td>
              <td className="p-3 border">使用60、听懂430、熟练45</td>
              <td className="p-3 border">退化中；无挽救2100后可能消失</td>
            </tr>
            {/* 松江方言 */}
            <tr>
              <td className="p-3 border">松江方言</td>
              <td className="p-3 border">松江全境、青浦大部、闵行浦西大部、奉贤西北</td>
              <td className="p-3 border">使用80、听懂600、熟练55</td>
              <td className="p-3 border">速退化中；无挽救约2150后可能消失</td>
            </tr>
            {/* 嘉定方言 */}
            <tr>
              <td className="p-3 border">嘉定方言</td>
              <td className="p-3 border">嘉定全境、宝山西/中部、青浦少量、昆山花桥/太仓浏河局部</td>
              <td className="p-3 border">使用40、听懂300、熟练25</td>
              <td className="p-3 border">急速退化；趋势下约2080后可能消失</td>
            </tr>
            {/* 崇明方言 */}
            <tr>
              <td className="p-3 border">崇明方言</td>
              <td className="p-3 border">崇明三岛</td>
              <td className="p-3 border">使用80、听懂250、熟练80</td>
              <td className="p-3 border">较稳定；乐观可传承10代</td>
            </tr>
            {/* 金山方言 */}
            <tr>
              <td className="p-3 border">金山方言</td>
              <td className="p-3 border">金山区与奉贤西部，嘉善/平湖接壤地块</td>
              <td className="p-3 border">使用&lt;40、听懂120、熟练&lt;20</td>
              <td className="p-3 border">较稳定但使用少；乐观可传承5~10代</td>
            </tr>
            {/* 吴江方言 */}
            <tr>
              <td className="p-3 border">吴江方言</td>
              <td className="p-3 border">江苏吴江全境、昆山南部、嘉兴/湖州接壤、青浦西部</td>
              <td className="p-3 border">使用120、听懂400、熟练100</td>
              <td className="p-3 border">相对稳定，预计2300年以后仍存</td>
            </tr>
          </tbody>
        </table>
        <p className="mt-3 text-sm text-gray-500">说明：以上数据为教学参考性描述，非官方统计。</p>
      </section>
    </div>
  )
}