import pandas as pd
import statsmodels.api as sm
import seaborn as sns
import matplotlib.pyplot as plt
import matplotlib.font_manager as fm

plt.rcParams['font.family'] = 'Malgun Gothic'

#CSV 불러오기
df = pd.read_csv("daily_mean_humidity.csv")

print(df.columns)

#피어슨상관계수 계산
correlation = df['humidity'].corr(df['fire'])
print(f"피어슨 상관계수: {correlation:.3f}")

#로지스틱 회귀
X = sm.add_constant(df['humidity'])
model = sm.Logit(df['fire'], X)
result = model.fit()
print(result.summary())

#그래프 시각화
sns.boxplot(x='fire', y='humidity', data=df)
plt.xlabel("산불 발생 여부")
plt.ylabel("상대습도(%)")
plt.title("2024 경상북도 산불 발생 여부에 따른 상대습도 분포")
plt.xticks([0, 1], ['미발생', '발생'])
plt.show()